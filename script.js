/* ============================================
   JOYCE IRABOR - 18TH BIRTHDAY
   Elegant Interactions with Gallery Animations
   ============================================ */

gsap.registerPlugin(ScrollTrigger);

// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    setTimeout(() => {
        preloader.classList.add('hidden');
        initAnimations();
    }, 2500);
});

// ============================================
// NAVIGATION
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// 3D TILT EFFECT FOR GALLERY
// ============================================
document.querySelectorAll('[data-tilt]').forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ============================================
// HERO ANIMATIONS
// ============================================
function initAnimations() {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    heroTl
        .to('.hero-tag', { opacity: 1, y: 0, duration: 0.8 })
        .to('.hero-age', { opacity: 1, y: 0, duration: 1 }, '-=0.4')
        .to('.title-small', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
        .to('.title-name', { opacity: 1, y: 0, duration: 1 }, '-=0.5')
        .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
        .to('.hero-line', { opacity: 1, scaleX: 1, duration: 0.6 }, '-=0.4')
        .to('.hero-cta', { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
        .to('.scroll-indicator', { opacity: 1, duration: 0.8 }, '-=0.4');

    // Gallery items with staggered animations
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 60,
            scale: 0.9,
            duration: 0.8,
            delay: (i % 4) * 0.1,
            ease: 'power3.out'
        });
    });

    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header.children, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%'
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.15
        });
    });

    // 18 Reasons items with staggered animations
    gsap.utils.toArray('.eighteen-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%'
            },
            opacity: 0,
            y: 40,
            scale: 0.95,
            duration: 0.6,
            delay: (i % 6) * 0.08,
            ease: 'power3.out'
        });
    });

    // Message text
    gsap.utils.toArray('.message-text, .message-greeting, .message-subgreeting, .message-signature').forEach((text, i) => {
        gsap.from(text, {
            scrollTrigger: {
                trigger: text,
                start: 'top 85%'
            },
            opacity: 0,
            y: 25,
            duration: 0.8,
            delay: i * 0.1
        });
    });

    // Playlist section
    gsap.from('.playlist-card', {
        scrollTrigger: {
            trigger: '.playlist-card',
            start: 'top 80%'
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.playlist-image-wrapper', {
        scrollTrigger: {
            trigger: '.playlist-image-wrapper',
            start: 'top 80%'
        },
        opacity: 0,
        x: -50,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.playlist-info > *', {
        scrollTrigger: {
            trigger: '.playlist-info',
            start: 'top 80%'
        },
        opacity: 0,
        x: 30,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.3
    });

    // Timeline items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: i * 0.1
        });
    });

    // Final section
    gsap.from('.final-content > *', {
        scrollTrigger: {
            trigger: '#final',
            start: 'top 60%'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15
    });
}

// ============================================
// LIGHTBOX
// ============================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const galleryItems = document.querySelectorAll('.gallery-item');
let currentIndex = 0;

const images = Array.from(galleryItems).map(item => item.querySelector('img').src);

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentIndex = index;
        lightboxImg.src = images[currentIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelector('.lightbox-prev').addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
});

document.querySelector('.lightbox-next').addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
});

function updateImage() {
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.9)';
    setTimeout(() => {
        lightboxImg.src = images[currentIndex];
        lightboxImg.style.opacity = '1';
        lightboxImg.style.transform = 'scale(1)';
    }, 150);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateImage();
    }
    if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % images.length;
        updateImage();
    }
});

// ============================================
// MUSIC CONTROL
// ============================================
const musicBtn = document.getElementById('music-control');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
    } else {
        bgMusic.play().catch(() => {});
        musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// ============================================
// ACTIVE NAV TRACKING
// ============================================
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { threshold: 0.3 });

sections.forEach(section => observer.observe(section));

// ============================================
// PERFORMANCE
// ============================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});

// Preload images
document.addEventListener('DOMContentLoaded', () => {
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// ============================================
// TOUCH SUPPORT FOR GALLERY TILT
// ============================================
if ('ontouchstart' in window) {
    document.querySelectorAll('[data-tilt]').forEach(element => {
        element.style.transform = 'none';
    });
}

// ============================================
// 18 REASONS HOVER EFFECT
// ============================================
document.querySelectorAll('.eighteen-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        const num = item.querySelector('.eighteen-num');
        if (num) num.style.transform = 'scale(1.1)';
    });
    item.addEventListener('mouseleave', () => {
        const num = item.querySelector('.eighteen-num');
        if (num) num.style.transform = 'scale(1)';
    });
});
