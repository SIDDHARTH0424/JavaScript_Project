# 🌿 Thrive Circle | Integrated Wellness Hub

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-Educational-blue.svg)](LICENSE)

> A comprehensive multi-page wellness web application demonstrating all 11 JavaScript practical concepts through an engaging, interactive interface. Perfect for JavaScript learners and web development students.

**✨ Features:** Interactive Games • Form Validation • Data Persistence • Timers • JSON Fetching • Theme Toggle • Responsive Design

## 📋 Project Overview

**Thrive Circle** is a holistic wellbeing platform that serves as a comprehensive demonstration of web development fundamentals. The project seamlessly integrates concepts from 11 practical sessions, creating a cohesive user experience centered around wellness, mindfulness, and personal growth.

### Key Features

- **Multi-page Navigation**: Seamless navigation between 4+ interconnected pages
- **Dynamic Content Generation**: JavaScript-powered DOM manipulation and content injection
- **Form Handling & Validation**: Comprehensive form processing with real-time feedback
- **Data Persistence**: localStorage and sessionStorage integration
- **Interactive Games & Tools**: Color matching game, fitness calculators, and reflection analyzers
- **Timer Functionality**: Focus timer with modular architecture
- **JSON Data Fetching**: Dynamic content loading from JSON files
- **Theme Customization**: Light/dark mode toggle with persistent preferences

## 🗂️ Project Structure

```
Integrated_Web_App/
├── index.html              # Home page with hero section and daily affirmations
├── programs.html           # Program listings with calendar table and bundle calculator
├── planner.html            # Wellness planner with forms, timer, and analyzers
├── resources.html          # Resource hub with games and storage playground
├── community.html          # Community page with redirect functionality
├── styles.css              # Comprehensive stylesheet with modern design
├── scripts/
│   ├── main.js             # Main application logic
│   ├── modules/
│   │   ├── storage.js      # localStorage/sessionStorage utilities
│   │   └── timer.js        # Timer module with callbacks
│   └── generate_doc.py     # Python script for DOCX report generation
├── assets/
│   └── images/
│       └── wellness.svg    # Wellness journey illustration
├── data/
│   └── cohort.json         # JSON data for Fetch API demonstration
├── Project_Report.docx     # Submission report template
└── README.md               # This file
```

## 🎯 Practical Concepts Coverage

### Practical 1: HTML Document Structure
- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<footer>`)
- Proper document structure and metadata
- Accessibility attributes (`aria-label`, `aria-current`)

**Location**: All HTML files

### Practical 2: Text Formatting & Emphasis
- Text emphasis with `<strong>`, `<em>`
- Inline styling and semantic text elements
- Proper use of typography elements

**Location**: `index.html`, `programs.html`, `planner.html`

### Practical 3: Hyperlinks & Media
- Navigation links between pages
- Embedded images with alt text
- External link handling
- Reload-based redirect functionality

**Location**: Navigation bars, `resources.html`, `community.html`

### Practical 4: Forms & Tables
- Comprehensive form controls (text, number, select, radio, checkbox, textarea)
- Structured data tables with semantic markup
- Form validation and submission handling

**Location**: `planner.html`, `programs.html`, `resources.html`

### Practical 5: Arrays, Loops & Conditionals
- Bundle calculator with array methods
- Loop-based dynamic content generation
- Conditional logic for discounts and calculations

**Location**: `programs.html` (bundle calculator), `scripts/main.js`

### Practical 6: String Manipulation & Text Processing
- Word and vowel counting
- Hashtag extraction with regex
- Email detection
- Text analysis utilities

**Location**: `planner.html` (Reflection Analyzer), `scripts/main.js`

### Practical 7: Event Handling & Interactive Games
- Color matching game with click events
- Random color generation
- Event-driven UI updates
- Interactive feedback system

**Location**: `resources.html` (Color Presence Challenge), `scripts/main.js`

### Practical 8: Functions & Data Structures
- Modular function organization
- Object destructuring
- Parameter defaults
- Function closures for private data

**Location**: `scripts/main.js`, `scripts/modules/storage.js`

### Practical 9: DOM Manipulation & Storage
- Dynamic element creation
- localStorage for theme persistence
- sessionStorage for visit counters
- Storage API integration

**Location**: `index.html`, `resources.html`, `scripts/main.js`

### Practical 10: Timers & JSON Handling
- setInterval for affirmations rotation
- Fetch API for JSON data loading
- Timer-based countdown functionality
- Asynchronous data processing

**Location**: `programs.html` (cohort data), `planner.html` (focus timer), `scripts/main.js`

### Practical 11: Modules & Advanced Concepts
- ES6 module imports/exports
- Modular timer system
- Code organization and separation of concerns
- Import/export patterns

**Location**: `scripts/main.js`, `scripts/modules/`

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Edge, Safari)
- Python 3.x (optional, for DOCX generation)
- Local web server (optional, for development)

### Installation

1. **Clone or Download** the project:
   ```bash
   git clone <repository-url>
   cd Integrated_Web_App
   ```

2. **Serve Locally** (Choose one method):

   **Method 1: Python HTTP Server**
   ```bash
   python -m http.server 5500
   ```
   Then open: `http://localhost:5500/index.html`

   **Method 2: Node.js HTTP Server** (if you have Node.js)
   ```bash
   npx http-server -p 5500
   ```

   **Method 3: VS Code Live Server**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

3. **Open in Browser**:
   - Navigate to `http://localhost:5500/index.html`
   - Or simply open `index.html` directly (some features may require a server)

## 📱 Pages & Features

### 🏠 Home Page (`index.html`)
- Hero section with navigation
- Daily affirmations (rotates every 6 seconds)
- Dynamic highlight cards injection
- Benefits list and weekly rhythm timeline
- Theme toggle and visit counter

### 📅 Programs Page (`programs.html`)
- Program listings with structured table
- Session bundle cost estimator
- Dynamic table row injection
- Community progress snapshot (JSON fetch)

### ✏️ Planner Page (`planner.html`)
- Personalised wellness plan form
- Plan summary and saved plans list
- 25-minute focus timer (Pomodoro)
- Reflection analyzer (word/vowel/hashtag detection)
- Squad grade evaluator (3-member scoring system)

### 🎮 Resources Page (`resources.html`)
- Color matching game
- Wellness logic lab (fitness calculators)
- Memory playground (localStorage/sessionStorage demo)
- Reload-based redirect functionality

### 👥 Community Page (`community.html`)
- Community inspiration portal
- Reload redirect to external mindfulness resource

## 🎨 Design Features

- **Modern Gradient Design**: Beautiful color transitions from blue to orange
- **Responsive Layout**: Grid and Flexbox for adaptive layouts
- **Card-based UI**: Clean, organized content sections
- **Dark Mode Support**: Toggle between light and dark themes
- **Smooth Animations**: CSS transitions and hover effects
- **Accessible**: ARIA labels and semantic HTML

## 💾 Data Persistence

- **localStorage**: Theme preferences, saved wellness plans
- **sessionStorage**: Visit counters, temporary form drafts

## 🔧 Customization

### Changing Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --primary: #2563eb;
  --secondary: #f97316;
  --accent: #10b981;
  /* ... */
}
```

### Adding New Programs
Edit the programs array in `scripts/main.js`:
```javascript
const focusAreas = [
  { title: "New Program", detail: "Description..." },
  // ...
];
```

### Modifying Timer Duration
Change the timer duration in `planner.html`:
```javascript
startFocusTimer(1500, ...) // 1500 seconds = 25 minutes
```

## 📝 Code Comments

All code includes detailed comments indicating:
- Which practical number the code demonstrates
- What concept is being illustrated
- Function purpose and usage

Example:
```javascript
// Practical 8: Import helper modules for storage and timers
import { savePlan, listPlans, clearPlans } from "./modules/storage.js";
```

## 🧪 Testing

1. **Navigation**: Test all links between pages
2. **Forms**: Submit forms and verify validation
3. **Storage**: Test theme toggle persistence across page reloads
4. **Games**: Play color matching game and verify scoring
5. **Timers**: Start focus timer and verify countdown
6. **Redirects**: Reload `resources.html` to test redirect functionality

## 📦 Submission Files

- All HTML files (`.html`)
- Stylesheet (`.css`)
- JavaScript files (`.js`)
- Assets (images, data files)
- Project Report (`.docx`)
- This README (`.md`)

## 🎓 Educational Purpose

This project demonstrates:
- Integration of multiple web development concepts
- Best practices in code organization
- Modern JavaScript features (ES6+)
- Responsive web design principles
- User experience considerations

## 👤 Author Information

**Student Details** (To be filled in Project_Report.docx):
- Name: ________________
- Enrollment Number: ________________
- Date: ________________

## 📄 License

This project is created for educational purposes as part of a JavaScript practical course.

## 🙏 Acknowledgments

- Design inspiration from modern wellness platforms
- Course curriculum from Final_01 through Final_11 practical sessions
- Community feedback and testing

---

**Note**: Replace placeholders in `Project_Report.docx` with your details and add screenshots before submission.

