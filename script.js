// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const statusMessage = document.getElementById('status');

// Hamburger Menu Toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Smooth Scrolling
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, observerOptions);

// Add fade-in class to sections
document.querySelectorAll('.section').forEach(section => {
  section.classList.add('fade-in');
  observer.observe(section);
});

// Typing Animation for Hero
function initTypingAnimation() {
  const typingElement = document.querySelector('.typing');
  const text = typingElement.textContent;
  typingElement.textContent = '';

  let i = 0;
  const typingInterval = setInterval(() => {
    if (i < text.length) {
      typingElement.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typingInterval);
    }
  }, 100);
}

// Initialize typing animation when hero is in view
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      initTypingAnimation();
      heroObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
  heroObserver.observe(heroSection);
}

// Initialize EmailJS (Replace with your actual public key)
(function() {
  emailjs.init("K1gfmeXvb_tJ8yYfp");
})();

// Contact Form Handling
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  // Show loading state
  statusMessage.textContent = 'Sending message...';
  statusMessage.style.color = '#cbd5e1';

  try {
    // Prepare email parameters
    const emailParams = {
      from_name: data.name,
      from_email: data.email,
      message: data.message,
      to_name: 'Nazir Ullah Khan',
      reply_to: data.email
    };

    // Send email using EmailJS
    const result = await emailjs.send(
      "service_c32vcoh",     // Replace with your EmailJS service ID
      "template_j498l2l",    // Replace with your EmailJS template ID
      emailParams
    );

    if (result.status === 200) {
      // Success
      statusMessage.textContent = 'Message sent successfully! I\'ll get back to you soon.';
      statusMessage.style.color = '#10b981';
      contactForm.reset();
    } else {
      throw new Error('Email service returned error');
    }

  } catch (error) {
    console.error('Error sending email:', error);

    // Fallback to mailto if EmailJS fails
    const subject = encodeURIComponent(`Portfolio Contact: ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );
    const mailtoLink = `mailto:nazirkhan1362002@gmail.com?subject=${subject}&body=${body}`;

    statusMessage.innerHTML = 'Direct email failed. <a href="' + mailtoLink + '" style="color: #6366f1;">Click here to open your email client</a> to send the message.';
    statusMessage.style.color = '#f59e0b';
  }
});

// Navbar Background Change on Scroll
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  const currentScrollY = window.scrollY;

  if (currentScrollY > 100) {
    navbar.style.background = 'rgba(2, 6, 23, 0.98)';
  } else {
    navbar.style.background = 'rgba(2, 6, 23, 0.95)';
  }

  lastScrollY = currentScrollY;
});

// Skill Cards Hover Effect
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.05)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});

// Project Cards Hover Effect
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    const image = card.querySelector('.project-image img');
    if (image) {
      image.style.transform = 'scale(1.1)';
    }
  });

  card.addEventListener('mouseleave', () => {
    const image = card.querySelector('.project-image img');
    if (image) {
      image.style.transform = 'scale(1)';
    }
  });
});

// Button Hover Effects
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    if (btn.classList.contains('secondary-btn')) {
      btn.style.transform = 'translateY(-2px) scale(1.05)';
    }
  });

  btn.addEventListener('mouseleave', () => {
    if (btn.classList.contains('secondary-btn')) {
      btn.style.transform = 'translateY(0) scale(1)';
    }
  });
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Add loading class to body for smooth transitions
  document.body.classList.add('loaded');

  // Initialize scroll animations
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // Add click sound effect (optional)
  // You can add audio files for click sounds if desired

  console.log('Portfolio loaded successfully!');
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Use debounced scroll handler
const debouncedScroll = debounce(() => {
  // Add any scroll-based animations or effects here
}, 10);

window.addEventListener('scroll', debouncedScroll);
