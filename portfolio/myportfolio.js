/* ===== script.js ===== */

// ===== CURSOR GLOW =====
const cursorGlow = document.getElementById('cursorGlow');

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ===== DARK MODE =====
const darkToggle = document.getElementById('darkModeToggle');

darkToggle.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle('light-mode');
    darkToggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('navList');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navList.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navList.classList.remove('open');
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('[data-target]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = link.getAttribute('data-target');
        if (target) {
            e.preventDefault();
            const section = document.getElementById(target);
            if (section) {
                section.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-target') === current) {
            link.classList.add('active');
        }
    });
});

// ===== TYPING ANIMATION =====
const typingText = document.getElementById('typingText');
const phrases = ['Front-End Developer', 'Web Designer', 'Computer Science Student'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
}

typeEffect();

// ===== STATS COUNTER ANIMATION =====
function animateStats() {
    const stats = [
        { element: document.getElementById('projectCount'), target: 10, suffix: '+' },
        { element: document.getElementById('yearCount'), target: 3, suffix: '+' },
        { element: document.getElementById('certCount'), target: 5, suffix: '+' }
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                stats.forEach(stat => {
                    if (!stat.element) return;
                    let current = 0;
                    const increment = 1;
                    const duration = 1500;
                    const steps = duration / 16;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= stat.target) {
                            current = stat.target;
                            stat.element.textContent = current + stat.suffix;
                            clearInterval(timer);
                        } else {
                            stat.element.textContent = current + stat.suffix;
                        }
                    }, 16);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

animateStats();

// ===== SKILL BAR ANIMATION =====
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            }
        });
    }, { threshold: 0.2 });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

animateSkillBars();

// ===== SCROLL REVEAL ANIMATION =====
function scrollReveal() {
    const elements = document.querySelectorAll('.project-card, .exp-card, .cert-card, .stat-card, .skill-category, .about-content, .contact-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
}

scrollReveal();

// ===== PREVENT DEFAULT ON SOCIAL LINKS =====
document.querySelectorAll('.hero-social a, .footer-social a, .contact-item a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href') === '#') {
            e.preventDefault();
        }
    });
});

// ===== CONTACT FORM =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn');
        btn.textContent = 'Sending...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.textContent = 'Message Sent! ✅';
            btn.style.background = 'linear-gradient(135deg, #00c853, #00e676)';
            setTimeout(() => {
                btn.textContent = 'Send Message';
                btn.disabled = false;
                btn.style.background = '';
                contactForm.reset();
            }, 3000);
        }, 2000);
    });
}

// ===== PROFILE IMAGE TILT =====
const profileFrame = document.querySelector('.profile-frame');
if (profileFrame) {
    profileFrame.addEventListener('mousemove', (e) => {
        const rect = profileFrame.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        profileFrame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    profileFrame.addEventListener('mouseleave', () => {
        profileFrame.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
}

// ===== SMOOTH SCROLL INDICATOR =====
document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
});

// ===== CERTIFICATE VIEW BUTTONS =====
document.querySelectorAll('.cert-card .btn-small').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Certificate preview coming soon! 🎓');
    });
});

// ===== PROJECT DEMO BUTTONS =====
document.querySelectorAll('.project-links .btn-small').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (btn.classList.contains('btn-demo')) {
            e.preventDefault();
            alert('Live demo coming soon! 🚀');
        }
    });
});