  $(document).ready(function() {
            // State
            let currentPalette = [];
            let savedPalettes = JSON.parse(localStorage.getItem('colorPalettes')) || [];
            
            // Initialize
            init();
            
            function init() {
                const savedColor = localStorage.getItem('lastColor') || '#6366f1';
                $('#color-picker').val(savedColor);
                updatePickerBackground(savedColor);
                updateColorInfo(savedColor);
                generateShades(savedColor);
                renderSavedPalettes();
                
                // Check for saved dark mode preference
                if (localStorage.getItem('darkMode') === 'true') {
                    $('html').addClass('dark');
                }
            }
            
            // Color Picker Change
            $('#color-picker').on('input', function() {
                const color = $(this).val();
                updatePickerBackground(color);
                updateColorInfo(color);
                generateShades(color);
                localStorage.setItem('lastColor', color);
            });
            
            // Update picker wrapper background
            function updatePickerBackground(color) {
                $('#picker-wrapper').css('background-color', color);
            }
            
            // Color Conversion Functions
            function hexToRgb(hex) {
                const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
                return result ? {
                    r: parseInt(result[1], 16),
                    g: parseInt(result[2], 16),
                    b: parseInt(result[3], 16)
                } : null;
            }
            
            function rgbToHsl(r, g, b) {
                r /= 255; g /= 255; b /= 255;
                const max = Math.max(r, g, b), min = Math.min(r, g, b);
                let h, s, l = (max + min) / 2;
                
                if (max === min) {
                    h = s = 0;
                } else {
                    const d = max - min;
                    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                    switch (max) {
                        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                        case g: h = ((b - r) / d + 2) / 6; break;
                        case b: h = ((r - g) / d + 4) / 6; break;
                    }
                }
                
                return {
                    h: Math.round(h * 360),
                    s: Math.round(s * 100),
                    l: Math.round(l * 100)
                };
            }
            
            function hslToHex(h, s, l) {
                s /= 100;
                l /= 100;
                const a = s * Math.min(l, 1 - l);
                const f = n => {
                    const k = (n + h / 30) % 12;
                    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
                    return Math.round(255 * color).toString(16).padStart(2, '0');
                };
                return `#${f(0)}${f(8)}${f(4)}`;
            }
            
            function rgbToHex(r, g, b) {
                return '#' + [r, g, b].map(x => {
                    const hex = x.toString(16);
                    return hex.length === 1 ? '0' + hex : hex;
                }).join('');
            }
            
            // Update Color Info Display
            function updateColorInfo(hex) {
                const rgb = hexToRgb(hex);
                const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
                
                $('#hex-value').text(hex.toUpperCase());
                $('#rgb-value').text(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`);
                $('#hsl-value').text(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`);
            }
            
            // Generate Shades/Tints
            function generateShades(baseColor) {
                const rgb = hexToRgb(baseColor);
                const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
                
                currentPalette = [];
                const variations = [10, 25, 40, 50, 60, 75, 85, 95];
                
                variations.forEach(lightness => {
                    const color = hslToHex(hsl.h, hsl.s, lightness);
                    currentPalette.push(color);
                });
                
                renderPalette(currentPalette);
                updatePreview(currentPalette);
            }
            
            // Generate Random Palette
            function generateRandomPalette() {
                currentPalette = [];
                const baseHue = Math.floor(Math.random() * 360);
                const schemes = ['analogous', 'complementary', 'triadic', 'tetradic'];
                const scheme = schemes[Math.floor(Math.random() * schemes.length)];
                
                let hues = [];
                
                switch(scheme) {
                    case 'analogous':
                        hues = [baseHue, (baseHue + 30) % 360, (baseHue + 60) % 360, (baseHue - 30 + 360) % 360];
                        break;
                    case 'complementary':
                        hues = [baseHue, (baseHue + 180) % 360];
                        break;
                    case 'triadic':
                        hues = [baseHue, (baseHue + 120) % 360, (baseHue + 240) % 360];
                        break;
                    case 'tetradic':
                        hues = [baseHue, (baseHue + 90) % 360, (baseHue + 180) % 360, (baseHue + 270) % 360];
                        break;
                }
                
                hues.forEach(hue => {
                    const saturation = 50 + Math.floor(Math.random() * 40);
                    const lightness = 40 + Math.floor(Math.random() * 30);
                    currentPalette.push(hslToHex(hue, saturation, lightness));
                });
                
                // Add variations
                while (currentPalette.length < 8) {
                    const randomHue = hues[Math.floor(Math.random() * hues.length)];
                    const saturation = 30 + Math.floor(Math.random() * 60);
                    const lightness = 30 + Math.floor(Math.random() * 50);
                    currentPalette.push(hslToHex(randomHue, saturation, lightness));
                }
                
                // Update color picker with first color
                const firstColor = currentPalette[0];
                $('#color-picker').val(firstColor);
                updatePickerBackground(firstColor);
                updateColorInfo(firstColor);
                
                renderPalette(currentPalette);
                updatePreview(currentPalette);
            }
            
            // Render Palette
            function renderPalette(colors) {
                const container = $('#palette-container');
                container.empty();
                
                colors.forEach((color, index) => {
                    const rgb = hexToRgb(color);
                    const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
                    const textColor = luminance > 0.5 ? 'text-gray-800' : 'text-white';
                    
                    const card = $(`
                        <div class="color-card rounded-2xl shadow-lg cursor-pointer overflow-hidden" style="animation-delay: ${index * 0.05}s">
                            <div class="aspect-square p-3 flex flex-col justify-between" style="background-color: ${color}">
                                <div class="flex justify-end">
                                    <button class="copy-color-btn w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center ${textColor} hover:bg-white/40 transition-all">
                                        <i class="fas fa-copy text-sm"></i>
                                    </button>
                                </div>
                                <div class="${textColor}">
                                    <p class="font-mono font-bold text-sm">${color.toUpperCase()}</p>
                                </div>
                            </div>
                        </div>
                    `);
                    
                    card.find('.copy-color-btn').on('click', function(e) {
                        e.stopPropagation();
                        copyToClipboard(color.toUpperCase());
                    });
                    
                    card.on('click', function() {
                        $('#color-picker').val(color);
                        updatePickerBackground(color);
                        updateColorInfo(color);
                        localStorage.setItem('lastColor', color);
                    });
                    
                    container.append(card);
                });
            }
            
            // Update Preview Elements
            function updatePreview(colors) {
                if (colors.length === 0) return;
                
                const primary = colors[Math.floor(colors.length / 2)] || colors[0];
                const secondary = colors[Math.floor(colors.length / 2) + 1] || colors[1] || colors[0];
                const accent = colors[Math.floor(colors.length / 2) + 2] || colors[2] || colors[0];
                
                $('#preview-header').css('background-color', primary);
                $('#preview-btn-primary').css('background-color', primary);
                $('#preview-btn-secondary').css('background-color', secondary);
                $('#preview-btn-accent').css({
                    'border-color': primary,
                    'color': primary
                });
                
                $('#preview-badge-1').css('background-color', primary);
                $('#preview-badge-2').css('background-color', secondary);
                $('#preview-badge-3').css('background-color', accent);
                
                $('#preview-avatar').css('background-color', primary);
                $('#preview-icon-1').css('background-color', primary);
                $('#preview-icon-2').css('background-color', secondary);
                $('#preview-icon-3').css('background-color', accent);
                
                $('#preview-progress > div').css('background', `linear-gradient(90deg, ${primary}, ${accent})`);
            }
            
            // Copy to Clipboard
            function copyToClipboard(text) {
                navigator.clipboard.writeText(text).then(() => {
                    showToast('Copied!', text, 'success');
                }).catch(() => {
                    // Fallback
                    const textarea = document.createElement('textarea');
                    textarea.value = text;
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                    showToast('Copied!', text, 'success');
                });
            }
            
            // Toast Notification
            function showToast(title, message, type = 'success') {
                const icons = {
                    success: 'fa-check-circle text-green-500',
                    error: 'fa-times-circle text-red-500',
                    info: 'fa-info-circle text-blue-500'
                };
                
                const toast = $(`
                    <div class="toast bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 flex items-center gap-3 min-w-[280px]">
                        <i class="fas ${icons[type]} text-xl"></i>
                        <div class="flex-1">
                            <p class="font-semibold text-gray-800 dark:text-white text-sm">${title}</p>
                            <p class="text-gray-500 dark:text-gray-400 text-xs font-mono">${message}</p>
                        </div>
                    </div>
                `);
                
                $('#toast-container').append(toast);
                
                setTimeout(() => {
                    toast.addClass('hide');
                    setTimeout(() => toast.remove(), 300);
                }, 2500);
            }
            
            // Save Palette
            function savePalette() {
                if (currentPalette.length === 0) {
                    showToast('Error', 'No palette to save', 'error');
                    return;
                }
                
                const palette = {
                    id: Date.now(),
                    colors: [...currentPalette],
                    date: new Date().toLocaleDateString()
                };
                
                savedPalettes.unshift(palette);
                if (savedPalettes.length > 12) savedPalettes.pop();
                
                localStorage.setItem('colorPalettes', JSON.stringify(savedPalettes));
                renderSavedPalettes();
                showToast('Saved!', 'Palette saved successfully', 'success');
            }
            
            // Render Saved Palettes
            function renderSavedPalettes() {
                const container = $('#saved-palettes-container');
                container.empty();
                
                if (savedPalettes.length === 0) {
                    container.append(`
                        <div class="text-center py-12 text-gray-400 dark:text-gray-600 col-span-full" id="no-saved-message">
                            <i class="fas fa-palette text-4xl mb-3"></i>
                            <p>No saved palettes yet. Generate and save your favorite palettes!</p>
                        </div>
                    `);
                    return;
                }
                
                savedPalettes.forEach((palette, index) => {
                    const card = $(`
                        <div class="saved-palette bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden cursor-pointer">
                            <div class="flex h-16">
                                ${palette.colors.slice(0, 6).map(c => `<div class="flex-1" style="background-color: ${c}"></div>`).join('')}
                            </div>
                            <div class="p-3 flex items-center justify-between">
                                <span class="text-xs text-gray-500 dark:text-gray-400">${palette.date}</span>
                                <div class="flex gap-2">
                                    <button class="load-palette-btn p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors" title="Load Palette">
                                        <i class="fas fa-upload text-gray-500 text-sm"></i>
                                    </button>
                                    <button class="delete-palette-btn p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors" title="Delete Palette">
                                        <i class="fas fa-trash text-red-500 text-sm"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `);
                    
                    card.find('.load-palette-btn').on('click', function(e) {
                        e.stopPropagation();
                        currentPalette = [...palette.colors];
                        renderPalette(currentPalette);
                        updatePreview(currentPalette);
                        
                        const firstColor = palette.colors[0];
                        $('#color-picker').val(firstColor);
                        updatePickerBackground(firstColor);
                        updateColorInfo(firstColor);
                        
                        showToast('Loaded!', 'Palette loaded successfully', 'info');
                    });
                    
                    card.find('.delete-palette-btn').on('click', function(e) {
                        e.stopPropagation();
                        savedPalettes.splice(index, 1);
                        localStorage.setItem('colorPalettes', JSON.stringify(savedPalettes));
                        renderSavedPalettes();
                        showToast('Deleted', 'Palette removed', 'info');
                    });
                    
                    container.append(card);
                });
            }
            
            // Export Functions
            function generateExport(format) {
                let output = '';
                
                switch(format) {
                    case 'css':
                        output = ':root {\n';
                        currentPalette.forEach((color, i) => {
                            output += `  --color-${i + 1}: ${color};\n`;
                        });
                        output += '}';
                        break;
                    case 'json':
                        output = JSON.stringify({
                            palette: currentPalette,
                            generated: new Date().toISOString()
                        }, null, 2);
                        break;
                    case 'scss':
                        currentPalette.forEach((color, i) => {
                            output += `$color-${i + 1}: ${color};\n`;
                        });
                        break;
                }
                
                return output;
            }
            
            // Event Handlers
            $('#generate-btn').on('click', generateRandomPalette);
            
            $('#generate-shades-btn').on('click', function() {
                const color = $('#color-picker').val();
                generateShades(color);
            });
            
            $('#save-btn').on('click', savePalette);
            
            $('#export-btn').on('click', function() {
                $('#export-content').text(generateExport('css'));
                $('#export-modal').removeClass('hidden').addClass('flex');
            });
            
            $('#close-modal').on('click', function() {
                $('#export-modal').removeClass('flex').addClass('hidden');
            });
            
            $('#export-modal').on('click', function(e) {
                if (e.target === this) {
                    $(this).removeClass('flex').addClass('hidden');
                }
            });
            
            $('.export-tab').on('click', function() {
                $('.export-tab').removeClass('bg-purple-500 text-white').addClass('bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300');
                $(this).removeClass('bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300').addClass('bg-purple-500 text-white');
                
                const format = $(this).data('tab');
                $('#export-content').text(generateExport(format));
            });
            
            $('#copy-export').on('click', function() {
                copyToClipboard($('#export-content').text());
            });
            
            // Copy color values on click
            $('.copy-trigger').on('click', function() {
                const format = $(this).data('format');
                let value = '';
                
                switch(format) {
                    case 'hex':
                        value = $('#hex-value').text();
                        break;
                    case 'rgb':
                        value = $('#rgb-value').text();
                        break;
                    case 'hsl':
                        value = $('#hsl-value').text();
                        break;
                }
                
                copyToClipboard(value);
            });
            
            // Dark Mode Toggle
            $('#dark-mode-toggle').on('click', function() {
                $('html').toggleClass('dark');
                const isDark = $('html').hasClass('dark');
                localStorage.setItem('darkMode', isDark);
            });
            
            // Clear All Saved Palettes
            $('#clear-saved-btn').on('click', function() {
                if (confirm('Are you sure you want to delete all saved palettes?')) {
                    savedPalettes = [];
                    localStorage.removeItem('colorPalettes');
                    renderSavedPalettes();
                    showToast('Cleared', 'All palettes deleted', 'info');
                }
            });
            
            // Keyboard shortcuts
            $(document).on('keydown', function(e) {
                if (e.key === 'Escape') {
                    $('#export-modal').removeClass('flex').addClass('hidden');
                }
                if (e.ctrlKey && e.key === 'g') {
                    e.preventDefault();
                    generateRandomPalette();
                }
                if (e.ctrlKey && e.key === 's') {
                    e.preventDefault();
                    savePalette();
                }
            });
        });

  
