/**
 * script.js — Rafael Charlie Samuel Tappy Portfolio
 * Handles scroll-reveal animations for all pages.
 */

document.addEventListener('DOMContentLoaded', () => {

    const observerOptions = { threshold: 0.1 };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // index.html — generic .reveal elements
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // gallery.html — project cards (already use .reveal)
    // blog.html — article cards
    document.querySelectorAll('.article-card').forEach(el => revealObserver.observe(el));

    // contact.html — contact cards
    document.querySelectorAll('.contact-card').forEach(el => revealObserver.observe(el));

    // Lightbox screenshot gallery
    const lightbox = document.getElementById('lightbox');
    const lightboxContent = document.getElementById('lightbox-content');
    const lightboxClose = document.querySelector('.lightbox-close');

    document.querySelectorAll('.lightbox-img').forEach(img => {
        img.addEventListener('click', () => {
            lightbox.classList.add('show');
            lightboxContent.src = img.src;
            lightboxContent.alt = img.alt;
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('show');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            lightbox.classList.remove('show');
        }
    });

});