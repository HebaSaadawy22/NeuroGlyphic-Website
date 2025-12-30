/* ============================================
   NeuroGlyphic - JavaScript Functionality
   ============================================ */

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link, [data-page]');
const pages = document.querySelectorAll('.page');
const navToggle = document.querySelector('.nav-toggle'); //menu icon on phone
const navMenu = document.querySelector('.nav-links');// controll links menu on phone to appear or disappear

// Navigation between pages

function navigateToPage(pageId) {
    // Update active page 
    pages.forEach(page => {
        page.classList.remove('active');
        if (page.id === pageId) {
            page.classList.add('active');
        }
    });
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });
    
    // Close mobile menu
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigation event listeners
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const pageId = link.dataset.page;
        if (pageId) {
            e.preventDefault();
            navigateToPage(pageId);
        }
    });
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// ============================================
// Contact Form
// ============================================

const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        contactForm.style.display = 'none';
        formSuccess.classList.add('show');
        
        // Reset after 5 seconds
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            formSuccess.classList.remove('show');
        }, 5000);
    });
}

// ============================================
// Smooth scroll for anchor links within Learn page
// ============================================

document.querySelectorAll('.topic-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId.startsWith('#topic-')) {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// ============================================
// Handle hash navigation on page load
// ============================================

window.addEventListener('load', () => {
    if (window.location.hash) {
        const pageId = window.location.hash.substring(1);
        const validPages = ['home', 'learn', 'about', 'contact'];
        if (validPages.includes(pageId)) {
            navigateToPage(pageId);
        }
    }
});
