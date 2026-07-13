/* ===== myportfolio.js ===== */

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
        { element: document.getElementById('projectCount'), target: 6, suffix: '' },
        { element: document.getElementById('certCount'), target: 3, suffix: '' }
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

// ============================================
// CERTIFICATE VIEW WITH LIGHTBOX MODAL
// ============================================

const certModal = document.getElementById('certModal');
const certModalImage = document.getElementById('certModalImage');
const certModalTitle = document.getElementById('certModalTitle');
const certModalIssuer = document.getElementById('certModalIssuer');
const certModalClose = document.getElementById('certModalClose');

// Certificate image mapping - USING YOUR FOLDER STRUCTURE
const certImageMap = {
    'devops': 'DevOps.png',
    'freelancing': 'Freelancing in Tech.png',
    'web3': 'Web3 Tech.png'
};

// Certificate title mapping (for display)
const certTitleMap = {
    'devops': 'DevOps Certificate',
    'freelancing': 'Freelancing in Tech',
    'web3': 'Web3 Technology'
};

// Certificate issuer mapping - UPDATE WITH YOUR ACTUAL ISSUERS
const certIssuerMap = {
    'devops': 'PCU MANILA',
    'freelancing': 'PCU MANILA',
    'web3': 'PCU MANILA'
};

document.querySelectorAll('.view-cert').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const certKey = btn.dataset.cert;
        
        // IMPORTANT: Path is Image/Cert/ (not assets/images/certificates/)
        const imageFile = certImageMap[certKey] || 'default.jpg';
        const imagePath = `Image/Cert/${imageFile}`;
        
        console.log('Loading certificate:', imagePath); // Debug
        
        // Set modal content
        certModalTitle.textContent = certTitleMap[certKey] || 'Certificate';
        certModalIssuer.textContent = certIssuerMap[certKey] || 'Issuer';
        certModalImage.src = imagePath;
        certModalImage.alt = certTitleMap[certKey] || 'Certificate';
        
        // Show modal
        certModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close modal functions
function closeCertModal() {
    certModal.classList.remove('active');
    document.body.style.overflow = '';
}

certModalClose.addEventListener('click', closeCertModal);

certModal.addEventListener('click', (e) => {
    if (e.target === certModal) {
        closeCertModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCertModal();
    }
});

// ============================================
// PROJECT CAROUSEL GALLERY
// ============================================

document.querySelectorAll('.project-gallery').forEach(gallery => {
    const images = gallery.querySelectorAll('.gallery-image');
    const dots = gallery.querySelectorAll('.dot');
    const prevBtn = gallery.querySelector('.prev');
    const nextBtn = gallery.querySelector('.next');
    const counter = gallery.querySelector('.gallery-counter');
    let currentIndex = 0;
    let interval;
    let isTransitioning = false;

    // Show specific image
    function showImage(index) {
        if (isTransitioning) return;
        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;
        if (index === currentIndex) return;

        isTransitioning = true;
        
        // Remove active from all
        images.forEach(img => img.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Set new active
        images[index].classList.add('active');
        dots[index].classList.add('active');

        // Update counter
        if (counter) {
            counter.textContent = `${index + 1} / ${images.length}`;
        }

        currentIndex = index;

        setTimeout(() => {
            isTransitioning = false;
        }, 600);
    }

    // Next image
    function nextImage() {
        const next = (currentIndex + 1) % images.length;
        showImage(next);
    }

    // Previous image
    function prevImage() {
        const prev = (currentIndex - 1 + images.length) % images.length;
        showImage(prev);
    }

    // Start auto-play
    function startAutoPlay() {
        if (images.length <= 1) return;
        stopAutoPlay();
        interval = setInterval(nextImage, 4000);
    }

    function stopAutoPlay() {
        clearInterval(interval);
    }

    // Event listeners for buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            stopAutoPlay();
            nextImage();
            setTimeout(startAutoPlay, 3000);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            stopAutoPlay();
            prevImage();
            setTimeout(startAutoPlay, 3000);
        });
    }

    // Event listeners for dots
    dots.forEach((dot, i) => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            if (i === currentIndex) return;
            stopAutoPlay();
            showImage(i);
            setTimeout(startAutoPlay, 3000);
        });
    });

    // Pause on hover
    gallery.addEventListener('mouseenter', stopAutoPlay);
    gallery.addEventListener('mouseleave', startAutoPlay);

    // Touch support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    gallery.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
    });

    gallery.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextImage();
            } else {
                prevImage();
            }
        }
        
        setTimeout(startAutoPlay, 3000);
    });

    // Keyboard support
    gallery.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            stopAutoPlay();
            nextImage();
            setTimeout(startAutoPlay, 3000);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stopAutoPlay();
            prevImage();
            setTimeout(startAutoPlay, 3000);
        }
    });

    // Start auto-play if more than 1 image
    if (images.length > 1) {
        if (counter) {
            counter.textContent = `1 / ${images.length}`;
        }
        startAutoPlay();
    } else {
        // Hide navigation if only 1 image
        gallery.querySelector('.gallery-dots')?.style.setProperty('display', 'none');
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        if (counter) counter.style.display = 'none';
    }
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

// ============================================
// CONTACT FORM WITH EMAILJS - FULLY WORKING
// ============================================

// Your EmailJS Credentials
const EMAILJS_PUBLIC_KEY = "wNdny99iZu2dQQV2Q";
const EMAILJS_SERVICE_ID = "service_portfolio";
const EMAILJS_TEMPLATE_ID = "template_l5nw487";

// Initialize EmailJS
(function() {
    emailjs.init(EMAILJS_PUBLIC_KEY);
})();

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // PREVENT DEFAULT BEHAVIOR - STOPS PAGE FROM SCROLLING/REFRESHING
        e.preventDefault();
        e.stopPropagation();
        
        // Get form values
        const name = this.querySelector('input[placeholder="Your Name"]').value;
        const email = this.querySelector('input[placeholder="Your Email"]').value;
        const subject = this.querySelector('input[placeholder="Subject"]').value || 'Portfolio Contact';
        const message = this.querySelector('textarea').value;
        
        const btn = this.querySelector('.btn');
        
        // Validate fields
        if (!name || !email || !message) {
            btn.textContent = '⚠️ Fill all fields';
            btn.style.background = 'linear-gradient(135deg, #ff6b35, #ff1744)';
            btn.style.color = '#fff';
            setTimeout(() => {
                btn.textContent = 'Send Message';
                btn.style.background = '';
                btn.style.color = '';
            }, 3000);
            return;
        }
        
        // Show sending state
        btn.textContent = 'Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.7';
        
        // Send email using EmailJS - MATCHING YOUR TEMPLATE VARIABLES
        emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            {
                from_name: name,           // Your template uses {{name}}
                from_email: email,         // Your template uses {{email}}
                subject: subject,       // Your template uses {{title}}
                message: message      // Your template uses {{message}}
            }
        )
        .then(function(response) {
            console.log('✅ SUCCESS!', response);
            btn.textContent = '✅ Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #00c853, #00e676)';
            btn.style.color = '#fff';
            btn.style.opacity = '1';
            contactForm.reset();
            
            setTimeout(() => {
                btn.textContent = 'Send Message';
                btn.disabled = false;
                btn.style.background = '';
                btn.style.color = '';
                btn.style.opacity = '1';
            }, 4000);
        })
        .catch(function(error) {
            console.error('❌ FAILED:', error);
            btn.textContent = '❌ Failed';
            btn.style.background = 'linear-gradient(135deg, #ff1744, #d50000)';
            btn.style.color = '#fff';
            btn.style.opacity = '1';
            
            setTimeout(() => {
                btn.textContent = 'Send Message';
                btn.disabled = false;
                btn.style.background = '';
                btn.style.color = '';
                btn.style.opacity = '1';
            }, 4000);
        });
    });
} else {
    console.error('❌ Contact form not found');
}