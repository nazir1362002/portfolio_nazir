# Nazir Ullah Khan - Interactive Portfolio

A modern, responsive portfolio website built with HTML, CSS, and JavaScript featuring smooth animations and interactive elements.

## Features

- 🎨 Modern glassmorphism design
- 📱 Fully responsive (mobile-first)
- ✨ Smooth animations and transitions
- 🎯 Interactive contact form with email sending
- 🌟 Scroll-triggered animations
- 📊 Skills showcase with hover effects
- 💼 Project portfolio with technology tags
- ⏰ Timeline for experience/education
- 🔗 Smooth scrolling navigation
- 🍔 Mobile hamburger menu

## Setup Instructions

### 1. EmailJS Configuration (For Contact Form)

To enable direct email sending from the contact form:

1. **Create an EmailJS account** at [https://www.emailjs.com/](https://www.emailjs.com/)

2. **Set up Email Service:**
   - Go to Email Services → Add New Service
   - Choose Gmail (or your preferred email provider)
   - Connect your email account

3. **Create Email Template:**
   - Go to Email Templates → Create New Template
   - Use this template structure:
     ```
     Subject: New Contact from {{from_name}}

     From: {{from_name}} ({{from_email}})

     Message:
     {{message}}

     ---
     This message was sent from your portfolio website.
     ```

4. **Get your credentials:**
   - Public Key (Account → General)
   - Service ID (Email Services)
   - Template ID (Email Templates)

5. **Update `script.js`:**
   ```javascript
   // Replace these placeholders with your actual credentials
   emailjs.init("YOUR_PUBLIC_KEY_HERE");

   const result = await emailjs.send(
     'YOUR_SERVICE_ID',     // Replace with your EmailJS service ID
     'YOUR_TEMPLATE_ID',    // Replace with your EmailJS template ID
     emailParams
   );
   ```

6. **Update contact email in HTML:**
   - Change `nazir@example.com` to your actual email address in `index.html`

### 2. Images Setup

Create an `images/` folder and add the following images:

- `profile.jpg` - Your profile picture
- `html.png` - HTML icon
- `css.png` - CSS icon
- `js.png` - JavaScript icon
- `node.png` - Node.js icon
- `git.png` - Git icon
- `network.png` - Networking icon
- `fastaid.jpg` - FastAid project screenshot
- `portfolio.jpg` - Portfolio project screenshot

### 3. Customization

- Update personal information in `index.html`
- Modify colors in `style.css` (main color: `#6366f1`)
- Add your actual project links and descriptions
- Update social media links in footer

### 4. Deployment

The portfolio is ready for deployment on any static hosting service:

- **GitHub Pages**: Push to GitHub and enable Pages
- **Netlify**: Drag & drop the files or connect GitHub repo
- **Vercel**: Connect GitHub repo for automatic deployment
- **Firebase Hosting**: Use Firebase CLI to deploy

## Development

To run locally:
1. Clone/download the files
2. Open `index.html` in your browser
3. For live reload during development, use a local server like:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx serve .

   # Using PHP
   php -S localhost:8000
   ```

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized CSS with modern properties
- Debounced scroll events
- Intersection Observer for animations
- Minimal JavaScript for better performance

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by Nazir Ullah Khan**
