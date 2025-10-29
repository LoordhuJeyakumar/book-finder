# 📚 Book Finder

A modern, responsive single-page application (SPA) for discovering and managing your personal book library. Built with vanilla JavaScript, HTML, and CSS—no frameworks or build tools required.

![Book Finder](https://img.shields.io/badge/Book-Finder-blue)
![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

---

## 🎯 Features

### Core Functionality
- **🔍 Book Search**: Search for books by title or author using the Open Library API
- **📖 Personal Library**: Save books to your personal collection
- **🔎 Search in Library**: Filter your saved books
- **📊 Sort Library**: Sort by title, author, year, or date added
- **📥 Export Library**: Download your library as JSON file
- **📝 Book Notes**: Add and edit personal notes for each book
- **📋 Copy to Clipboard**: Instantly copy book details with one click
- **💾 Data Persistence**: All data stored in browser localStorage
- **🎨 Modern UI**: Clean, responsive design with dark/light theme
- **🌙 Dark Mode**: Toggle between light and dark themes

### User Experience
- **⚡ Fast Performance**: Debounced search for optimal API usage
- **🎭 Smooth Animations**: Card entrance effects with modern transitions
- **✨ Toast Notifications**: Visual feedback for all user actions
- **📱 Responsive Design**: Mobile-first approach with adaptive layouts
- **♿ Accessible**: Keyboard navigation and screen reader support
- **🎨 Theme Toggle**: Switch between light and dark modes
- **👆 Clear Hover States**: All interactive elements have visible feedback

---

## 🚀 Quick Start

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/yourusername/book-finder.git
cd book-finder
```

2. **Install development dependencies** (optional):
```bash
npm install
```

3. **Run the application**:
```bash
npm start
```

The app will open automatically at `http://localhost:8080`

---

## 📖 Project Structure

```
book-finder/
├── index.html                  # Main SPA entry point
├── pages/                      # Multi-page directory
│   └── library.html           # Library page
├── assets/
│   ├── css/
│   │   ├── main.css           # Global styles & theme
│   │   ├── components.css      # Component styles
│   │   └── utilities.css      # Utility classes
│   ├── js/
│   │   ├── main.js            # Application entry point
│   │   ├── app.js             # Core SPA logic
│   │   ├── api/               # API integrations
│   │   │   └── bookService.js
│   │   ├── components/        # UI components
│   │   │   ├── bookCard.js
│   │   │   ├── modal.js
│   │   │   └── toast.js
│   │   ├── pages/             # Multi-page scripts
│   │   │   └── library.js
│   │   ├── state/             # State management
│   │   │   └── stateManager.js
│   │   └── utils/             # Utilities
│   │       ├── constants.js
│   │       ├── helpers.js
│   │       ├── dom.js
│   │       ├── errors.js
│   │       ├── theme.js
│   │       ├── validation.js
│   │       └── javascriptConcepts.js
│   └── images/
│       └── no-cover.png
├── docs/                       # Complete documentation
└── README.md                   # This file
```

---

## 🛠️ Tech Stack

### Core Technologies
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Grid and Flexbox
- **Vanilla JavaScript (ES6+)**: No frameworks—pure JS with ES6 modules
- **Browser APIs**: Fetch, Clipboard, localStorage, Intersection Observer

### APIs Used
- **[Open Library API](https://openlibrary.org/developers/api)**: Book search and data
- **Search endpoint**: `/search.json`
- **Book details**: `/works/{id}.json`
- **Cover images**: `https://covers.openlibrary.org/b/id/{cover-id}.jpg`

---

## 💡 Usage

### Searching for Books
1. Enter a book title or author name in the search bar
2. Click "Search" or press Enter
3. Browse results displayed as cards
4. Click "Add to Library" to save books

### Managing Your Library
1. Click "My Library" in navigation
2. Search within your library
3. Sort by different criteria
4. Edit book details or add notes
5. Export your library as JSON

### Theme Toggle
1. Click the 🌙 / ☀️ button in navigation
2. Theme switches instantly
3. Your preference is saved

---

## 📚 Documentation

Complete documentation available in `docs/`:
- Product Requirements Document (PRD)
- Technical Specifications
- API Documentation
- Developer Guide
- Testing Checklist
- Accessibility Guide
- And more!

---

## 🎓 What This Demonstrates

- **ES6+ JavaScript**: Modules, async/await, classes, destructuring
- **Modern CSS**: Grid, Flexbox, variables, animations
- **SPA Architecture**: Single-page application pattern
- **Multi-Page Architecture**: Traditional multi-page pattern
- **Browser APIs**: Fetch, localStorage, Clipboard, Intersection Observer
- **State Management**: Centralized state with localStorage
- **Component Pattern**: Reusable UI components
- **Dark/Light Themes**: Theme switching system
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Keyboard navigation, ARIA labels

---

## 🌐 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

---

## 📄 License

MIT License

---

## 🙏 Acknowledgments

- [Open Library](https://openlibrary.org/) for the free book database API
- Modern web standards and browser APIs

---

**Made with ❤️ using vanilla JavaScript**

---