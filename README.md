# 🌍 EnviroLearn - Environmental Science Education Platform

## Overview

**EnviroLearn** is a comprehensive, data-driven environmental science education platform designed to provide students, educators, and researchers with interactive visualizations, real-time statistics, and detailed information about global environmental challenges.

This responsive web application covers critical environmental topics including pollution, climate change, biodiversity, ecology, natural resources, and sustainable development. Built with vanilla HTML5, CSS3, and JavaScript—no heavy frameworks—the platform delivers fast performance and easy customization.

---

## 📌 Key Features

### Core Features
- ✅ **Data-Driven Insights**: Real-time environmental statistics with interactive visualizations
- ✅ **Interactive Charts & Graphs**: Chart.js-powered visualizations for pollution, climate, biodiversity data
- ✅ **Mobile-Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- ✅ **Smooth Animations**: Parallax effects, scroll animations, fade-in transitions, floating effects
- ✅ **Counter Animations**: Dynamic animated counters for statistics with easing functions
- ✅ **Intersection Observer API**: Performance-optimized scroll animations and lazy loading
- ✅ **Lightweight & Fast**: No external frameworks—pure vanilla JS for optimal performance
- ✅ **Accessible Navigation**: Sticky header with mobile menu toggle and smooth scroll

### Advanced Features
- 📊 **8+ Interactive Data Visualizations** (doughnut, bar, pie, line charts)
- 🎯 **Animated Hero Section** with dynamic stat counters and parallax effects
- 🔍 **Detailed Content Cards** with hover effects and color-coded indicators
- 📱 **Mobile Menu Toggle** with smooth animations and responsive behavior
- ⚡ **Scroll-to-Top Button** with dynamic visibility based on scroll position
- 🎨 **Beautiful Gradient Styling** with modern glassmorphism effects
- 🔊 **Sound Design Friendly** with semantic HTML for accessibility

---

## 🏗️ Project Architecture

### Directory Structure
```
Environmental Science/
├── index.html                    # Home page with hero section and overview
├── script.js                     # Legacy global charts and utilities
├── style.css                     # Legacy global styles
│
├── pages/                        # Individual topic pages
│   ├── pollution.html           # Air, water, soil, noise pollution data
│   ├── ecology.html             # Ecosystem dynamics and energy flow
│   ├── biodiversity.html        # Biodiversity loss and species data
│   ├── climate.html             # Climate change and temperature data
│   ├── resources.html           # Natural resources and energy mix
│   ├── data.html                # Comprehensive data visualizations
│   └── about.html               # Project information and contact
│
├── scripts/                      # JavaScript modules
│   ├── main.js                  # Core functionality (navigation, animations, utilities)
│   ├── home.js                  # Home page specific features
│   └── pollution.js             # Pollution page charts and interactions
│
├── styles/                       # CSS stylesheets
│   ├── main.css                 # Global styles (2065 lines)
│   ├── home.css                 # Home page specific styles
│   └── pollution.css            # Pollution page specific styles
│
└── README.md                     # Project documentation
```

---

## 🌱 Pages & Topics Covered

### 🏠 **Home Page** (`index.html`)
- **Hero Section**: Eye-catching introduction with animated statistics
- **Environmental Overview**: Quick cards introducing major topics
- **Key Statistics Dashboard**: 9 critical environmental metrics
- **Latest Research Section**: Featured studies and reports
- **Call-to-Action Section**: Links to detailed content

### 💨 **Pollution Page** (`pages/pollution.html`)
**Content:**
- **Air Pollution Crisis**: PM2.5 data, health impacts, regional analysis
  - Global death toll: 7M annually
  - 91% population exposed to dangerous levels
  - Top polluted countries: India, Pakistan, Bangladesh
  
- **Water Pollution**: Ocean crisis, plastic waste, chemical contamination
  - 8M tons plastic entering oceans yearly
  - 80% of wastewater untreated
  - 2.1B people lack safe drinking water
  
- **Soil Contamination**: Chemical pollution, agricultural impact
  - 33% of global soil degraded
  - 24B tons eroded annually
  - Heavy metal contamination

- **Noise Pollution**: Urban health risk
  - WHO limit: 65 dB
  - 1.1B people at risk
  - Economic cost: $5.9B annually (EU)

**Data Visualizations:**
- Pollution type distribution (doughnut chart)
- Air quality by country (bar chart)
- Water pollution sources (pie chart)
- Noise levels by source (bar chart)

### 🌿 **Ecology Page** (`pages/ecology.html`)
- Ecosystem dynamics and food chains
- Energy flow in ecosystems (logarithmic scale)
- Biodiversity within ecosystems
- Human-ecosystem interactions

### 🐾 **Biodiversity Page** (`pages/biodiversity.html`)
- Global species distribution and diversity
- 69% decline in wildlife since 1970
- Species extinction rates
- Conservation efforts

### 🌡️ **Climate Page** (`pages/climate.html`)
- Global temperature anomalies (1880-2024)
- 1.1°C rise since pre-industrial
- Greenhouse gas emissions
- Climate impacts and projections

### 💧 **Resources Page** (`pages/resources.html`)
- Natural resource utilization
- Global energy mix breakdown
- Renewable energy adoption
- Resource sustainability

### 📊 **Data Page** (`pages/data.html`)
- Consolidated data visualizations
- Interactive charts and graphs
- Export functionality for data analysis

### ℹ️ **About Page** (`pages/about.html`)
- Project information
- Author details and contact
- Educational purpose and target audience

---

## 🛠️ Technologies & Dependencies

### Core Technologies
- **HTML5**: Semantic markup with modern structure
- **CSS3**: Advanced features including:
  - CSS Grid & Flexbox for responsive layouts
  - Linear Gradients & glassmorphism
  - CSS Animations & Transitions
  - Media Queries for responsive design
  
- **JavaScript (Vanilla)**: Pure JS without frameworks
  - DOM manipulation
  - Event listeners and handlers
  - Intersection Observer API for performance
  - RequestAnimationFrame for smooth animations

### External Libraries
- **Chart.js** (CDN): Interactive data visualization
  - Doughnut charts for distributions
  - Bar charts for comparisons
  - Pie charts for compositions
  - Line charts for trends

### Browser APIs Used
- Intersection Observer (scroll animations)
- RequestAnimationFrame (smooth animations)
- LocalStorage (potential for future features)
- Fetch API (for future data integration)

---

## 💻 Key JavaScript Functionalities

### `main.js` - Core Utilities
```javascript
- Mobile menu toggle with smooth animations
- Navigation smooth scroll with offset for sticky header
- Intersection Observer for fade-in animations
- Scroll-to-Top button with visibility management
- Image lazy loading
- Utility functions (formatNumber, debounce)
- Global EnviroLearn object for cross-script access
```

### `home.js` - Home Page Features
```javascript
- animateHeroStats() - Counter animations for hero section
- addCardHoverEffects() - Interactive card transformations
- initializeCounters() - Statistics counter animations
- addParallaxEffect() - Hero section parallax scrolling
- initializeEnhancedStats() - Advanced stat card animations
- animateNumber() - Number formatting and animation
```

### `pollution.js` - Pollution Page Features
```javascript
- initializePollutionCharts() - Chart.js setup and configuration
- initializeCounterAnimations() - Animated stat values
- initializeScrollAnimations() - Element fade-in on scroll
- addInteractiveFeatures() - Card hover effects and tracking
- addPollutionLevelIndicators() - Color-coded severity indicators
```

---

## 📊 Interactive Elements & Animations

### Animation Types Implemented
1. **Fade-In Animations**: Elements appear with opacity and transform on scroll
2. **Counter Animations**: Numbers count up with easing functions (easeOutQuart)
3. **Parallax Effects**: Background elements move at different speeds during scroll
4. **Hover Transforms**: Cards scale and translate on mouse hover
5. **Floating Animations**: Subtle up-down motion for visual interest
6. **Reveal Animations**: Sections slide in from below on scroll

### Performance Optimizations
- **RequestAnimationFrame**: Smooth 60fps animations
- **Intersection Observer**: Efficient scroll detection without event spam
- **Lazy Loading**: Images load on demand
- **Debouncing**: Scroll event handlers debounced to reduce calls
- **CSS Transitions**: Hardware-accelerated animations for performance

---

## 🎨 Color Scheme & Design System

### Primary Colors
- **Green Gradient**: `#2e7d32` to `#388e3c` (eco-friendly theme)
- **Accent Colors**: 
  - Red: `#ff6b6b` (air pollution)
  - Teal: `#4ecdc4` (water)
  - Blue: `#45b7d1` (soil)
  - Yellow: `#feca57` (light pollution)

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Responsive Sizes**: 0.95rem to 2.2rem depending on breakpoints

### Spacing & Layout
- **Container Max-Width**: 1400px
- **Grid Gap**: 30px for card spacing
- **Section Padding**: 80px vertical, responsive horizontal

---

## 🚀 How to Run the Project

### Option 1: Direct Browser
```bash
1. Navigate to the project folder
2. Double-click index.html
3. Website opens in default browser
```

### Option 2: Local Server (Recommended)
```bash
# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000

# Node.js (http-server)
npx http-server

# PHP
php -S localhost:8000
```
Then open: **http://localhost:8000**

### Option 3: VS Code Live Server
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

---

## 📈 Key Statistics Showcased

| Topic | Stat | Value |
|-------|------|-------|
| **Air Pollution** | Premature Deaths/Year | 7M |
| **Water Pollution** | Plastic in Oceans/Year | 8M tons |
| **Biodiversity** | Wildlife Decline (1970-2024) | 69% |
| **Climate** | Temperature Rise (1880-2024) | 1.1°C |
| **Soil** | Degraded Land | 33% |
| **Renewable Energy** | Global Energy Mix | 30% |
| **Water Scarcity** | People Affected | 2.3B |
| **Carbon Emissions** | Global CO₂ (2023) | 36.8B tons |

---

## 🔧 Customization Guide

### Updating Statistics
Edit the Chart.js data in `scripts/pollution.js` and `script.js`:
```javascript
data: [42, 28, 18, 8, 4],  // Update numbers
labels: ['Label1', 'Label2'],  // Update labels
```

### Changing Colors
Modify CSS variables in `styles/main.css`:
```css
background: linear-gradient(135deg, #2e7d32 0%, #388e3c 100%);
```

### Adding New Pages
1. Create HTML file in `pages/` folder
2. Include navigation in header (copy from existing page)
3. Link scripts: `main.js` + page-specific script
4. Create CSS file in `styles/` folder
5. Update navigation menu in all pages

---

## 🌐 Live Demo & Deployment

**Live Website**: https://369keyurmistry.github.io/environmental-science/


---

## 📝 Browser Support

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)

---

## 📄 License & Attribution

This project is open-source and available for educational and academic purposes.

**Data Sources:**
- IPCC (Intergovernmental Panel on Climate Change)
- WHO (World Health Organization)
- UNEP (United Nations Environment Programme)
- IQAir Global Air Quality Index
- WWF Living Planet Report

---

## 👨‍💻 Developer Information

**Author**: Keyur Mistry  

**Contact & Links**:
- Email: keyurmistry334@gmail.com
- GitHub: https://github.com/369KeYuRmIsTrY

**Created**: 2024-2025  
**Last Updated**: January 2026

---

## 🎓 Use Cases

- 📚 **Student Projects**: Perfect for environmental science assignments
- 🎓 **Educational Presentations**: Use in classrooms and seminars
- 📊 **Research Dashboard**: Display environmental data and trends
- 🌍 **Awareness Campaign**: Spread environmental consciousness
- 💼 **Portfolio Project**: Showcase web development skills

---

## 🔮 Future Enhancements

- [ ] Real-time data integration from APIs
- [ ] User authentication and personalized dashboards
- [ ] PDF export functionality for reports
- [ ] Multi-language support
- [ ] Search functionality
- [ ] Dark mode toggle
- [ ] Community forum or comments section
- [ ] Mobile app version (Flutter)
- [ ] Advanced data filtering and analysis tools
- [ ] User contribution system for data updates

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs and issues
- Suggest new features
- Improve documentation
- Add more environmental data
- Enhance UI/UX

---

## ❓ FAQ

**Q: Can I use this for commercial purposes?**  
A: For commercial use, please contact the author.

**Q: Are the statistics verified?**  
A: All data is sourced from reputable organizations (IPCC, WHO, UNEP, etc.).

**Q: How often is data updated?**  
A: Manual updates are performed quarterly. Automated integration coming soon.

**Q: Can I customize this for my organization?**  
A: Yes! The code is modular and easy to customize.

---

## 📞 Support & Feedback

Have questions or suggestions? Reach out through:
- GitHub Issues
- Email: keyurmistry334@gmail.com
- GitHub Discussions

---

**Made with ❤️ for environmental awareness and education**

