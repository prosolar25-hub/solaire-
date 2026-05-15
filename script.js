/* ============================================================================
   HAMZA SOLAR SOLUTIONS - JAVASCRIPT
   ============================================================================ */

// ============ DOM ELEMENTS ============
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const langSwitch = document.querySelector('.lang-switch');
const contactForm = document.getElementById('contactForm');

// ============ LANGUAGE DATA ============
const translations = {
    ar: {
        nav: {
            home: 'الرئيسية',
            services: 'الخدمات',
            about: 'من نحن',
            blog: 'المدونة',
            testimonials: 'آراء العملاء',
            contact: 'التواصل'
        },
        hero: {
            title: 'حلول الطاقة الشمسية الموثوقة في مكناس',
            subtitle: 'توفير الكهرباء وحماية البيئة - خدماتنا متخصصة للمنازل والفنادق والمشاريع الصحية',
            btn1: 'تواصل معنا عبر واتس آب',
            btn2: 'استكشف خدماتنا'
        }
    },
    fr: {
        nav: {
            home: 'Accueil',
            services: 'Services',
            about: 'À propos',
            blog: 'Blog',
            testimonials: 'Avis',
            contact: 'Contact'
        },
        hero: {
            title: 'Solutions d\'énergie solaire fiables à Meknès',
            subtitle: 'Économies d\'électricité et protection de l\'environnement - Nos services pour maisons, hôtels et projets de santé',
            btn1: 'Contactez-nous via WhatsApp',
            btn2: 'Explorez nos services'
        }
    }
};

let currentLanguage = 'ar';

// ============ MOBILE MENU TOGGLE ============
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
    }
});

// ============ LANGUAGE TOGGLE ============
langSwitch.addEventListener('click', () => {
    toggleLanguage();
});

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'fr' : 'ar';
    
    if (currentLanguage === 'fr') {
        document.documentElement.lang = 'fr';
        document.documentElement.dir = 'ltr';
        langSwitch.textContent = 'العربية';
    } else {
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';
        langSwitch.textContent = 'FR';
    }
    
    updatePageContent();
}

function updatePageContent() {
    // Update navigation links
    if (currentLanguage === 'fr') {
        // French translations
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = getFrenchText(key);
        });
    } else {
        // Arabic is default, content already in Arabic
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = getArabicText(key);
        });
    }
}

function getArabicText(key) {
    const keys = key.split('.');
    let obj = translations.ar;
    keys.forEach(k => obj = obj[k] || '');
    return obj;
}

function getFrenchText(key) {
    const keys = key.split('.');
    let obj = translations.fr;
    keys.forEach(k => obj = obj[k] || '');
    return obj;
}

// ============ FORM HANDLING ============
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        service: document.getElementById('service').value,
        consumption: document.getElementById('consumption').value,
        message: document.getElementById('message').value
    };
    
    // Format WhatsApp message
    const whatsappMessage = formatWhatsAppMessage(formData);
    
    // Send to WhatsApp
    const whatsappURL = `https://wa.me/212618343565?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappURL, '_blank');
    
    // Show success message
    showSuccessMessage();
    
    // Reset form
    contactForm.reset();
});

function formatWhatsAppMessage(data) {
    const serviceNames = {
        residential: 'منزل / فيلا',
        agricultural: 'مشروع فلاحي',
        hotel: 'مشروع فندقي',
        health: 'مشروع صحي',
        maintenance: 'صيانة وتفتيش',
        other: 'آخر'
    };
    
    return `استفسار جديد من الموقع:
📝 الاسم: ${data.name}
📱 الهاتف: ${data.phone}
📧 البريد: ${data.email || 'غير محدد'}
🔆 الخدمة: ${serviceNames[data.service] || data.service}
⚡ الاستهلاك الشهري: ${data.consumption} كيلووات ساعة
📄 الملاحظات: ${data.message || 'بدون ملاحظات'}`;
}

function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.textContent = currentLanguage === 'ar' 
        ? '✓ تم إرسال استفسارك بنجاح! سنتواصل معك قريباً' 
        : '✓ Votre demande a été envoyée avec succès!';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Add CSS for success message dynamically
const style = document.createElement('style');
style.textContent = `
    .success-message {
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        animation: slideIn 0.3s ease, slideOut 0.3s ease 4.7s;
        z-index: 10000;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============ SMOOTH SCROLLING ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ============ SCROLL ANIMATIONS ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards and blog cards
document.querySelectorAll('.service-card, .blog-card, .testimonial-card').forEach(card => {
    observer.observe(card);
});

// Add fade-in animation
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInStyle);

// ============ ACTIVE NAV LINK HIGHLIGHTING ============
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active link styling
const activeLinkStyle = document.createElement('style');
activeLinkStyle.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(activeLinkStyle);

// ============ LAZY LOADING FOR IMAGES ============
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============ TESTIMONIALS CAROUSEL (AUTO-SCROLL) ============
let testimonialIndex = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function rotateTestimonials() {
    if (testimonialCards.length > 3) {
        testimonialCards.forEach(card => card.style.display = 'none');
        testimonialCards[testimonialIndex % testimonialCards.length].style.display = 'block';
        testimonialIndex++;
        
        setTimeout(rotateTestimonials, 6000); // Change every 6 seconds
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Start testimonials rotation on mobile
    if (window.innerWidth < 768) {
        rotateTestimonials();
    }
});

// ============ UTILITY: Check form fields ============
function validatePhoneNumber(phone) {
    const moroccanPhoneRegex = /^(?:\+212|0)[567]\d{8}$/;
    return moroccanPhoneRegex.test(phone);
}

// Add phone validation to form
document.getElementById('phone').addEventListener('blur', function() {
    if (this.value && !validatePhoneNumber(this.value)) {
        this.style.borderColor = '#ff6b6b';
    } else {
        this.style.borderColor = '';
    }
});

// ============ REVEAL (generic) OBSERVER ============
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ============ PAGE TRANSITIONS (simple) ============
// Add small entrance animation on load
document.addEventListener('DOMContentLoaded', () => {
    requestAnimationFrame(() => {
        document.body.classList.add('page-enter');
        requestAnimationFrame(() => {
            document.body.classList.add('page-enter-active');
            setTimeout(() => {
                document.body.classList.remove('page-enter', 'page-enter-active');
            }, 420);
        });
    });
});

// Intercept internal link clicks to play a quick fade-out before navigation
document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href) return;
    if (href.startsWith('#') || a.target === '_blank' || a.hasAttribute('download') || (a.rel && a.rel.includes('external'))) return;
    try {
        const url = new URL(href, location.href);
        if (url.origin !== location.origin) return;
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        document.body.classList.add('page-leave');
        requestAnimationFrame(() => document.body.classList.add('page-leave-active'));
        setTimeout(() => { location.href = url.href; }, 260);
    } catch (err) {
        // ignore invalid/unsupported URLs
    }
});

console.log('✓ Hamza Solar Solutions - Script loaded successfully');
