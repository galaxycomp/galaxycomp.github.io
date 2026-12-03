// ==========================================
// GALAXY INFOTECH - COMPLETE JAVASCRIPT
// ==========================================

// Preloader
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 1500);
});

// ==========================================
// NAVIGATION
// ==========================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll to top button
    const scrollTop = document.getElementById('scrollTop');
    if (window.scrollY > 500) {
        scrollTop.classList.add('visible');
    } else {
        scrollTop.classList.remove('visible');
    }
});

// Mobile menu toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Scroll to top
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ==========================================
// HERO SLIDER
// ==========================================
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let slideInterval;

// Create dots
if (dotsContainer) {
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
}

function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    document.querySelectorAll('.slider-dots .dot')[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    document.querySelectorAll('.slider-dots .dot')[currentSlide].classList.add('active');
}

function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
}

function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prev);
}

if (prevBtn) prevBtn.addEventListener('click', () => {
    prevSlide();
    resetInterval();
});

if (nextBtn) nextBtn.addEventListener('click', () => {
    nextSlide();
    resetInterval();
});

function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
}

slideInterval = setInterval(nextSlide, 5000);

// ==========================================
// STATS COUNTER
// ==========================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };
        updateCounter();
    });
}

// Intersection Observer for counter animation
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    let counterAnimated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterAnimated) {
                animateCounters();
                counterAnimated = true;
            }
        });
    }, { threshold: 0.5 });
    observer.observe(statsSection);
}

// ==========================================
// TESTIMONIAL SLIDER
// ==========================================
const testimonialTrack = document.getElementById('testimonialTrack');
const testPrev = document.getElementById('testPrev');
const testNext = document.getElementById('testNext');
let testIndex = 0;

if (testNext && testPrev && testimonialTrack) {
    const testCards = testimonialTrack.querySelectorAll('.testimonial-card');
    const cardsVisible = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;

    testNext.addEventListener('click', () => {
        if (testIndex < testCards.length - cardsVisible) {
            testIndex++;
            updateTestimonialPosition();
        }
    });

    testPrev.addEventListener('click', () => {
        if (testIndex > 0) {
            testIndex--;
            updateTestimonialPosition();
        }
    });

    function updateTestimonialPosition() {
        const cardWidth = testCards[0].offsetWidth + 30; // gap
        testimonialTrack.style.transform = `translateX(-${testIndex * cardWidth}px)`;
    }
}

// ==========================================
// COURSE FILTER (Courses Page)
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-full-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        courseCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Mode toggle
const modeBtns = document.querySelectorAll('.mode-btn');
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// ==========================================
// GALLERY FILTER & LIGHTBOX
// ==========================================
const galleryFilters = document.querySelectorAll('.gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

galleryFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        galleryFilters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');

        const filterValue = filter.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                item.style.animation = 'fadeInUp 0.5s ease';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Lightbox
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
    });
});

if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });
}

// ==========================================
// CONTACT FORM VALIDATION & SUBMISSION
// ==========================================
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const course = document.getElementById('course').value;
        const mode = document.getElementById('mode').value;
        const qualification = document.getElementById('qualification').value;
        const message = document.getElementById('message').value.trim();

        // Clear errors
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

        // Validation
        let isValid = true;

        if (name.length < 2) {
            document.getElementById('nameError').textContent = 'Please enter a valid name';
            isValid = false;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            document.getElementById('phoneError').textContent = 'Please enter a valid 10-digit phone number';
            isValid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address';
            isValid = false;
        }

        if (message.length < 10) {
            document.getElementById('messageError').textContent = 'Message should be at least 10 characters';
            isValid = false;
        }

        if (isValid) {
            // Construct email body
            const subject = `New Enquiry from ${name} - Galaxy Infotech Website`;
            const body = `
Name: ${name}
Phone: ${phone}
Email: ${email}
Course Interested: ${course || 'Not specified'}
Learning Mode: ${mode || 'Not specified'}
Qualification: ${qualification || 'Not specified'}

Message:
${message}

---
Sent from Galaxy Infotech Website Contact Form
            `;

            // Open email client with pre-filled content
            const mailtoLink = `mailto:galaxyinfocomp@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoLink;

            // Show success message
            contactForm.style.display = 'none';
            successMessage.classList.add('show');
        }
    });
}

// Reset form function
function resetForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    if (contactForm && successMessage) {
        contactForm.reset();
        contactForm.style.display = 'block';
        successMessage.classList.remove('show');
    }
}

// ==========================================
// FAQ ACCORDION
// ==========================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all
        faqItems.forEach(faq => faq.classList.remove('active'));
        
        // Toggle current
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// ==========================================
// SCROLL ANIMATIONS (Fade In)
// ==========================================
const fadeElements = document.querySelectorAll('.about-card, .course-card, .board-card, .mission-card, .stat-card, .course-full-card, .gallery-item, .badge-card, .leader-card, .feature-item, .info-card');

fadeElements.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => fadeObserver.observe(el));

// ==========================================
// SMOOTH SCROLLING FOR ALL ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==========================================
// PARTICLES BACKGROUND (Simple)
// ==========================================
function createParticles() {
    const particlesContainer = document.getElementById('particles-js');
    if (!particlesContainer) return;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(108, 99, 255, ${Math.random() * 0.5 + 0.1});
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s infinite linear;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Add float animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(0) translateX(0); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px); opacity: 0; }
    }
`;
document.head.appendChild(style);

createParticles();

// ==========================================
// TYPING EFFECT FOR HERO (Optional Enhancement)
// ==========================================
const heroSubtexts = [
    "Your Gateway to Digital Excellence & Computer Literacy",
    "C, C++, Java, Python, VB, HTML & More",
    "Flexible Learning - Learn From Anywhere, Anytime",
    "Expert Computer Education for All School Boards"
];