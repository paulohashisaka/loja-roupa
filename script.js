const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ==================== NAVIGATION MENU ====================
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

function setMenu(open) {
    navMenu.classList.toggle('show-menu', open);
    navToggle.setAttribute('aria-expanded', String(open));
    if (open) {
        navClose.focus();
    }
}

navToggle.addEventListener('click', () => setMenu(true));
navClose.addEventListener('click', () => {
    setMenu(false);
    navToggle.focus();
});
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
        setMenu(false);
        navToggle.focus();
    }
});

// ==================== SCROLL: ACTIVE LINK, HEADER, SCROLL-TOP ====================
// Um único listener, limitado a um frame por vez com requestAnimationFrame.
const header = document.getElementById('header');
const scrollTopBtn = document.getElementById('scroll-top');
const sections = [...document.querySelectorAll('section[id]')]
    .map(section => ({
        section,
        link: document.querySelector(`.nav__link[href="#${section.id}"]`)
    }))
    .filter(item => item.link);

function onScroll() {
    const y = window.scrollY;

    header.classList.toggle('header--scrolled', y >= 50);
    scrollTopBtn.classList.toggle('show', y >= 400);

    sections.forEach(({ section, link }) => {
        const top = section.offsetTop - 100;
        const isActive = y > top && y <= top + section.offsetHeight;
        link.classList.toggle('active-link', isActive);
    });
}

let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
            onScroll();
            ticking = false;
        });
    }
}, { passive: true });
onScroll();

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

// A rolagem suave dos links âncora é feita pelo CSS (scroll-behavior + scroll-padding-top).

// ==================== FAQ ACCORDION ====================
const faqItems = document.querySelectorAll('.faq__item');

function setFaq(item, open) {
    item.classList.toggle('active', open);
    const toggle = item.querySelector('.faq__toggle');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Ocultar resposta' : 'Mostrar resposta');
}

faqItems.forEach(item => {
    item.querySelector('.faq__question').addEventListener('click', () => {
        const willOpen = !item.classList.contains('active');
        faqItems.forEach(other => setFaq(other, false));
        setFaq(item, willOpen);
    });
});

// ==================== ANIMATION ON SCROLL ====================
const animatedElements = document.querySelectorAll('[data-aos]');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    animatedElements.forEach(el => el.classList.add('aos-animate'));
} else {
    const aosObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(el => aosObserver.observe(el));
}

// ==================== GALLERY MODAL ====================
// O modal é criado uma única vez e reaproveitado. Os estilos ficam no style.css.
const modal = document.createElement('div');
modal.className = 'gallery-modal';
modal.hidden = true;
modal.setAttribute('role', 'dialog');
modal.setAttribute('aria-modal', 'true');
modal.setAttribute('aria-label', 'Imagem ampliada');
modal.innerHTML = `
    <div class="gallery-modal__overlay"></div>
    <div class="gallery-modal__content">
        <button type="button" class="gallery-modal__close" aria-label="Fechar imagem">
            <i class="fas fa-times" aria-hidden="true"></i>
        </button>
        <img class="gallery-modal__img" src="" alt="">
    </div>
`;
document.body.appendChild(modal);

const modalImg = modal.querySelector('.gallery-modal__img');
const modalClose = modal.querySelector('.gallery-modal__close');
let lastFocused = null;

function openModal(img) {
    lastFocused = document.activeElement;
    // Usa uma versão maior da imagem do Unsplash para a visualização ampliada
    modalImg.src = img.src.replace(/([?&])w=\d+/, '$1w=1600');
    modalImg.alt = img.alt;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
}

function closeModal() {
    modal.hidden = true;
    modalImg.src = '';
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
}

modal.querySelector('.gallery-modal__overlay').addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
    // Mantém o foco dentro do modal enquanto ele está aberto
    if (e.key === 'Tab' && !modal.hidden) {
        e.preventDefault();
        modalClose.focus();
    }
});

document.querySelectorAll('.galeria__item').forEach(item => {
    const img = item.querySelector('.galeria__img');
    if (!img) return;

    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `Ampliar imagem: ${img.alt}`);

    item.addEventListener('click', () => openModal(img));
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(img);
        }
    });
});

// ==================== COUNTER ANIMATION ====================
const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);

        const statNumber = entry.target.querySelector('.hero__stat-number');
        const text = statNumber.textContent;
        const target = parseInt(text.replace(/\D/g, ''), 10);
        if (!target || prefersReducedMotion) return;

        const suffix = text.replace(/[\d.,\s]/g, '');
        const duration = 2000;
        const start = performance.now();

        const update = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            statNumber.textContent = Math.ceil(target * progress) + suffix;
            if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
    });
}, { threshold: 0.5 });

document.querySelectorAll('.hero__stat').forEach(stat => statsObserver.observe(stat));

// ==================== CATEGORY CARD TILT EFFECT ====================
// (será revisto na fase 4 do redesign)
if (!prefersReducedMotion) {
    document.querySelectorAll('.categoria__card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transition = 'transform 0.1s ease';
        });

        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const rotateX = (e.clientY - rect.top - rect.height / 2) / 10;
            const rotateY = (rect.width / 2 - (e.clientX - rect.left)) / 10;
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', function () {
            this.style.transition = 'transform 0.3s ease';
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ==================== TESTIMONIAL CARDS HOVER EFFECT ====================
// (será revisto na fase 4 do redesign)
const testimonialCards = document.querySelectorAll('.depoimento__card');

testimonialCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        testimonialCards.forEach(other => {
            if (other !== card) {
                other.style.opacity = '0.7';
                other.style.transform = 'scale(0.95)';
            }
        });
    });

    card.addEventListener('mouseleave', () => {
        testimonialCards.forEach(other => {
            other.style.opacity = '1';
            other.style.transform = 'scale(1)';
        });
    });
});

// ==================== FOOTER YEAR ====================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
