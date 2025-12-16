# 🎨 ColorCraft - Color Picker & Palette Generator

<div align="center">

![ColorCraft Banner](https://img.shields.io/badge/ColorCraft-Palette%20Generator-667eea?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMiAyMmMtNC45NyAwLTktNC4wMy05LTlzNC4wMy05IDktOSA5IDQuMDMgOSA5LTQuMDMgOS05IDl6Ii8+PC9zdmc+)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![jQuery](https://img.shields.io/badge/jQuery-0769AD?style=flat-square&logo=jquery&logoColor=white)](https://jquery.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

**A modern, feature-rich color picker and palette generator for designers and developers.**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Screenshots](#-screenshots) • [License](#-license)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Installation](#-installation)
- [Usage](#-usage)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Color Formats](#-color-formats)
- [Export Options](#-export-options)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Browser Support](#-browser-support)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🌟 Overview

**ColorCraft** is a fully functional, responsive, and user-friendly color palette generator designed for designers and developers. It allows you to:

- Pick colors using an intuitive color picker
- Generate harmonious color palettes
- Copy color values in multiple formats (HEX, RGB, HSL)
- Preview colors on real UI components
- Save and export your favorite palettes

---

## ✨ Features

### 🎯 Core Features

| Feature | Description |
|---------|-------------|
| 🎨 **Color Picker** | Interactive circular color picker with real-time updates |
| 📊 **Multi-format Display** | View colors in HEX, RGB, and HSL formats |
| 🎭 **Palette Generation** | Auto-generate 8 harmonious shades and tints |
| 🎲 **Random Palettes** | Generate random palettes using color theory algorithms |
| 📋 **Click-to-Copy** | One-click copying of any color value |
| 👁️ **Live Preview** | See colors applied to realistic UI components |

### 💾 Storage & Export

| Feature | Description |
|---------|-------------|
| 💾 **Save Palettes** | Store up to 12 palettes in localStorage |
| 📤 **Export CSS** | Export as CSS custom properties (variables) |
| 📤 **Export JSON** | Export palette data as JSON |
| 📤 **Export SCSS** | Export as SCSS variables |
| 🔄 **Persistent State** | Remembers your last color and preferences |

### 🎨 UI/UX Features

| Feature | Description |
|---------|-------------|
| 🌙 **Dark Mode** | Full dark mode support with toggle |
| 📱 **Responsive Design** | Works on mobile, tablet, and desktop |
| ✨ **Smooth Animations** | Beautiful transitions and micro-interactions |
| 🔔 **Toast Notifications** | Visual feedback for all actions |
| ⌨️ **Keyboard Shortcuts** | Quick actions with keyboard |

---

## 📸 Screenshots

### Light Mode
```
┌─────────────────────────────────────────────────────────────┐
│  🎨 ColorCraft                                    [🌙]      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│     ┌──────┐      HEX: #6366F1                             │
│     │ 🎨   │      RGB: rgb(99, 102, 241)                   │
│     └──────┘      HSL: hsl(239, 84%, 67%)                  │
│                                                             │
│  [🎲 Random] [🎭 Shades] [💾 Save] [📤 Export]             │
│                                                             │
│  Generated Palette:                                         │
│  ┌────┬────┬────┬────┬────┬────┬────┬────┐                │
│  │    │    │    │    │    │    │    │    │                │
│  └────┴────┴────┴────┴────┴────┴────┴────┘                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Dark Mode
```
┌─────────────────────────────────────────────────────────────┐
│  🎨 ColorCraft                                    [☀️]      │
├─────────────────────────────────────────────────────────────┤
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │
└─────────────────────────────────────────────────────────────┘
```

---

## 📥 Installation

### Method 1: Direct Download (Easiest)

1. **Download** the project files
2. **Open** `index.html` in your web browser
3. **Done!** Start creating palettes

```bash
# Or clone with Git
git clone https://github.com/ocean/colorcraft-palette-generator.git
cd colorcraft-palette-generator
```

### Method 2: Using Local Server

```bash
# Using Python 3
python -m http.server 8000

# Using PHP
php -S localhost:8000

# Using Node.js (npx)
npx serve .

# Using Node.js (live-server)
npx live-server --port=3000
```

Then open `http://localhost:8000` in your browser.

### Method 3: Using npm

```bash
# Clone repository
git clone https://github.com/ocean/colorcraft-palette-generator.git

# Navigate to project
cd colorcraft-palette-generator

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 📖 Usage

### Basic Usage

1. **Pick a Color**
   - Click on the circular color picker
   - Select your desired base color

2. **View Color Formats**
   - See the color in HEX, RGB, and HSL formats
   - Click any format card to copy the value

3. **Generate Palette**
   - Click "Generate Shades" for shades/tints of selected color
   - Click "Random Palette" for a completely new palette

4. **Save & Export**
   - Click "Save Palette" to store your favorite palettes
   - Click "Export" to download as CSS, JSON, or SCSS

### Palette Generation Methods

#### Generate Shades
Creates 8 variations of the selected color from lightest to darkest:
- Lightness values: 10%, 25%, 40%, 50%, 60%, 75%, 85%, 95%

#### Random Palette
Generates palettes using color theory schemes:
- **Analogous**: Colors adjacent on the color wheel
- **Complementary**: Colors opposite on the color wheel
- **Triadic**: Three colors equally spaced (120° apart)
- **Tetradic**: Four colors equally spaced (90° apart)

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + G` | Generate random palette |
| `Ctrl + S` | Save current palette |
| `Escape` | Close export modal |

---

## 🎨 Color Formats

### Supported Formats

| Format | Example | Common Use |
|--------|---------|------------|
| **HEX** | `#6366F1` | CSS, Web Development |
| **RGB** | `rgb(99, 102, 241)` | CSS, JavaScript |
| **HSL** | `hsl(239, 84%, 67%)` | CSS, Color Manipulation |

### Conversion Examples

```javascript
// HEX to RGB
"#6366F1" → rgb(99, 102, 241)

// RGB to HSL
rgb(99, 102, 241) → hsl(239, 84%, 67%)

// HSL to HEX
hsl(239, 84%, 67%) → "#6366F1"
```

---

## 📤 Export Options

### CSS Variables
```css
:root {
  --color-1: #e0e1fc;
  --color-2: #a5a7f5;
  --color-3: #6b6eee;
  --color-4: #5558e8;
  --color-5: #4044e1;
  --color-6: #2529c9;
  --color-7: #1a1d9e;
  --color-8: #0f1173;
}
```

### JSON
```json
{
  "palette": [
    "#e0e1fc",
    "#a5a7f5",
    "#6b6eee",
    "#5558e8",
    "#4044e1",
    "#2529c9",
    "#1a1d9e",
    "#0f1173"
  ],
  "generated": "2024-01-15T10:30:00.000Z"
}
```

### SCSS Variables
```scss
$color-1: #e0e1fc;
$color-2: #a5a7f5;
$color-3: #6b6eee;
$color-4: #5558e8;
$color-5: #4044e1;
$color-6: #2529c9;
$color-7: #1a1d9e;
$color-8: #0f1173;
```

---

## 📁 Project Structure

```
colorcraft-palette-generator/
│
├── 📄 index.html          # Main application (all-in-one)
├── 📄 package.json        # Project configuration
├── 📄 README.md           # This documentation file
├── 📄 LICENSE             # MIT License
│
└── 📁 assets/             # (Optional) Additional assets
    ├── 📁 images/         # Screenshots
    └── 📁 docs/           # Extra documentation
```

---

## 🛠️ Technologies Used

| Technology | Purpose | Version |
|------------|---------|---------|
| ![HTML5](https://img.shields.io/badge/-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | Structure | HTML5 |
| ![Tailwind](https://img.shields.io/badge/-Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white) | Styling | 3.x (CDN) |
| ![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | Animations | CSS3 |
| ![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Logic | ES6+ |
| ![jQuery](https://img.shields.io/badge/-jQuery-0769AD?style=flat-square&logo=jquery&logoColor=white) | DOM Manipulation | 3.7.1 |
| ![Font Awesome](https://img.shields.io/badge/-Font_Awesome-528DD7?style=flat-square&logo=font-awesome&logoColor=white) | Icons | 6.4.0 |

### CDN Resources

```html
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- jQuery -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

---

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| ![Chrome](https://img.shields.io/badge/-Chrome-4285F4?style=flat-square&logo=google-chrome&logoColor=white) | 80+ | ✅ Supported |
| ![Firefox](https://img.shields.io/badge/-Firefox-FF7139?style=flat-square&logo=firefox&logoColor=white) | 75+ | ✅ Supported |
| ![Safari](https://img.shields.io/badge/-Safari-000000?style=flat-square&logo=safari&logoColor=white) | 13+ | ✅ Supported |
| ![Edge](https://img.shields.io/badge/-Edge-0078D7?style=flat-square&logo=microsoft-edge&logoColor=white) | 80+ | ✅ Supported |
| ![Opera](https://img.shields.io/badge/-Opera-FF1B2D?style=flat-square&logo=opera&logoColor=white) | 67+ | ✅ Supported |
| ![IE](https://img.shields.io/badge/-IE-0076D6?style=flat-square&logo=internet-explorer&logoColor=white) | - | ❌ Not Supported |

---

## 💾 Local Storage

The application uses localStorage to persist data:

| Key | Description | Type |
|-----|-------------|------|
| `lastColor` | Last selected color | String (HEX) |
| `colorPalettes` | Array of saved palettes | JSON Array |
| `darkMode` | Dark mode preference | Boolean |

---

## 🎯 Use Cases

- **Web Designers** - Create color schemes for websites
- **UI/UX Designers** - Generate consistent color palettes
- **Developers** - Get color values in multiple formats
- **Brand Designers** - Create brand color guidelines
- **Students** - Learn about color theory and harmonies
- **Artists** - Find color inspiration

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Steps to Contribute

1. **Fork** the repository
   ```bash
   git fork https://github.com/ocean/colorcraft-palette-generator.git
   ```

2. **Create** a feature branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```

3. **Commit** your changes
   ```bash
   git commit -m "Add some AmazingFeature"
   ```

4. **Push** to the branch
   ```bash
   git push origin feature/AmazingFeature
   ```

5. **Open** a Pull Request

### Guidelines

- Follow existing code style
- Test on multiple browsers
- Update documentation as needed
- Add comments for complex logic

---

## 📝 Changelog

### Version 1.0.0 (Current)

#### ✅ Added
- Color picker with real-time updates
- HEX, RGB, HSL format display
- Palette generation (shades/tints)
- Random palette generator (4 color schemes)
- Click-to-copy functionality
- Live UI preview section
- Save palettes to localStorage
- Export as CSS/JSON/SCSS
- Dark mode support
- Responsive design (mobile + desktop)
- Keyboard shortcuts
- Toast notifications
- Smooth animations and transitions

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2024 Ocean

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👤 Author

<div align="center">

### 🌊 Ocean

[![GitHub](https://img.shields.io/badge/-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ocean)
[![Twitter](https://img.shields.io/badge/-Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/ocean)
[![LinkedIn](https://img.shields.io/badge/-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/ocean)

**Made with ❤️ and ☕ by Ocean**

</div>

---

## 💬 Support

If you have any questions or need help:

- 📧 **Email**: hello@ocean.dev
- 🐛 **Issues**: [Open an Issue](https://github.com/ocean/colorcraft-palette-generator/issues)
- ⭐ **Star**: Star this repo if you find it helpful!

---

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [jQuery](https://jquery.com/) - Fast, small JavaScript library
- [Font Awesome](https://fontawesome.com/) - Icon library
- Color theory concepts from various design resources

---

<div align="center">

**⭐ If you like this project, please give it a star! ⭐**

[⬆ Back to Top](#-colorcraft---color-picker--palette-generator)

---

© 2024 Ocean. All rights reserved.

</div>
```

---

## 📋 Summary

This README.md file includes:

| Section | Description |
|---------|-------------|
| **Header** | Project title, badges, and quick links |
| **Table of Contents** | Easy navigation |
| **Overview** | Brief project description |
| **Features** | All features organized in tables |
| **Screenshots** | Visual representation |
| **Installation** | 3 different installation methods |
| **Usage** | How to use the tool |
| **Keyboard Shortcuts** | Quick reference |
| **Color Formats** | Supported formats with examples |
| **Export Options** | CSS, JSON, SCSS examples |
| **Project Structure** | File organization |
| **Technologies** | Tech stack with badges |
| **Browser Support** | Compatibility table |
| **Local Storage** | Data persistence info |
| **Use Cases** | Who can use this tool |
| **Contributing** | How to contribute |
| **Changelog** | Version history |
| **License** | MIT License |
| **Author** | Your info (Ocean) |
| **Support** | Contact information |
| **Acknowledgments** | Credits |
