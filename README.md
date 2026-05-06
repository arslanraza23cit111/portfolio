# Arslan Raza — Portfolio Website

A modern, responsive portfolio website showcasing web development skills and projects. Built with vanilla HTML, CSS, and JavaScript with a focus on clean design and smooth user interactions.

## 🎨 Features

- **Modern Design**: Elegant light theme with warm color palette (cream, navy, coral)
- **Responsive Layout**: Fully responsive design that works seamlessly on all devices
- **Smooth Animations**: Scroll reveal effects and interactive animations using Intersection Observer API
- **Mobile Menu**: Functional hamburger menu for mobile navigation
- **Navbar Scroll Detection**: Dynamic navbar styling on scroll
- **Contact Form**: Integrated contact form for inquiries
- **Skill Progression**: Animated skill bars with level indicators
- **Active Navigation Highlighting**: Section-aware navigation highlights as you scroll

## 📁 Project Structure

```
portfolio/
├── index.html      # Main HTML structure
├── style.css       # Complete styling and theme
├── script.js       # Interactive functionality
└── README.md       # This file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS variables, Flexbox, and Grid
- **JavaScript (Vanilla)**: No frameworks or dependencies
- **Fonts**: 
  - Cormorant Garamond (Serif)
  - DM Sans (Body)
  - DM Mono (Code/Mono)

## 🎯 Sections

1. **Hero**: Eye-catching introduction with call-to-action buttons
2. **About**: Personal background and professional overview
3. **Skills**: Technology stack with animated progress bars
4. **Projects**: Showcase of completed projects
5. **Contact**: Contact form and social links

## 💻 Getting Started

1. Clone or download the repository
2. Open `index.html` in your web browser
3. No build process or dependencies needed!

## 📝 Customization

### Colors
Edit the CSS variables in `style.css`:
```css
--cream:       #faf7f2;
--navy:        #1a2035;
--coral:       #e8604c;
```

### Fonts
Google Fonts are imported via CDN. Modify the font links in the `<head>` of `index.html`.

### Content
Update text content directly in `index.html`. All sections are clearly marked with HTML comments.

## 🚀 Features Breakdown

### Scroll Reveal Animation
Elements with `.reveal` class fade in as they come into view:
```html
<div class="reveal delay-1">Content</div>
```

### Skill Cards
Animated progress bars for skills:
```html
<div class="skill-card" data-level="90">Skill Name</div>
```

### Mobile Menu
Responsive navigation with click-to-close functionality.

## 📱 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers

## 📄 License

This portfolio is personal work. Feel free to use it as a template for your own portfolio.

## 👤 About

**Arslan Raza** — Web Developer  
CIT Graduate | 8+ Technologies | 2+ Projects

---

**Built with care and attention to detail** ✨
