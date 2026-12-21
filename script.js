/* ==========================================================================
   Bella Moda - interações da página
   - Menu mobile
   - Header e botões flutuantes (WhatsApp e "voltar ao topo") ao rolar
   - Link ativo do menu conforme a seção visível
   - Animações de entrada ao rolar
   - Galeria com <dialog> nativo
   - Contador das estatísticas do hero
   O FAQ não precisa de JavaScript: usa <details name="faq"> nativo.
   A rolagem suave dos links é feita pelo CSS (scroll-behavior).
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Trava/destrava a rolagem da página (usado pelo menu e pela galeria)
function lockScroll(locked) {
    document.body.classList.toggle('no-scroll', locked);
}

// ==================== MENU MOBILE ====================
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navBackdrop = document.getElementById('nav-backdrop');
// Conteúdo "atrás" do menu: fica inerte (sem foco/clique) enquanto o menu está aberto
const pageBehindMenu = document.querySelectorAll('main, footer, .whatsapp-float, .scroll-top');

function setMenu(open) {
    navMenu.classList.toggle('show-menu', open);
    navBackdrop.classList.toggle('show', open);
    navToggle.setAttribute('aria-expanded', String(open));
    pageBehindMenu.forEach(el => { el.inert = open; });
    lockScroll(open);
}

navToggle.addEventListener('click', () => {
    setMenu(true);
    navClose.focus();
});

navClose.addEventListener('click', () => {
    setMenu(false);
    navToggle.focus();
});

navBackdrop.addEventListener('click', () => setMenu(false));

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
        setMenu(false);
        navToggle.focus();
    }
});

// Se a tela crescer com o menu aberto (ex.: girar o tablet), fecha o menu
window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
});

// ==================== HEADER E BOTÕES FLUTUANTES ====================
// Um único listener de scroll, no máximo uma execução por frame.
const header = document.getElementById('header');
const scrollTopBtn = document.getElementById('scroll-top');
const whatsappFloat = document.querySelector('.whatsapp-float');

function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('header--scrolled', y >= 50);
    whatsappFloat.classList.toggle('show', y >= 300);
    scrollTopBtn.classList.toggle('show', y >= 400);
}

let ticking = false;
window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
        onScroll();
        ticking = false;
    });
}, { passive: true });
onScroll();

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

// ==================== LINK ATIVO DO MENU ====================
// Marca o link da seção que está passando pelo meio da tela.
const navLinks = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const href = `#${entry.target.id}`;
        navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === href;
            link.classList.toggle('active-link', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

// ==================== ANIMAÇÕES AO ROLAR ====================
const animatedElements = document.querySelectorAll('[data-aos]');

if (prefersReducedMotion) {
    animatedElements.forEach(el => el.classList.add('aos-animate'));
} else {
    const aosObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(el => aosObserver.observe(el));
}

// ==================== GALERIA ====================
// <dialog> nativo: o navegador cuida do foco, da tecla Esc e de bloquear o resto da página.
const galleryDialog = document.createElement('dialog');
galleryDialog.className = 'gallery-modal';
galleryDialog.setAttribute('aria-label', 'Imagem ampliada');
galleryDialog.innerHTML = `
    <button type="button" class="gallery-modal__close" aria-label="Fechar imagem">
        <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
    </button>
    <img class="gallery-modal__img" alt="">
`;
document.body.appendChild(galleryDialog);

const galleryImg = galleryDialog.querySelector('.gallery-modal__img');

function openGallery(img) {
    // Usa uma versão maior da imagem do Unsplash para a visualização ampliada
    galleryImg.src = img.src.replace(/([?&])w=\d+/, '$1w=1600');
    galleryImg.alt = img.alt;
    galleryDialog.showModal();
    lockScroll(true);
}

galleryDialog.querySelector('.gallery-modal__close').addEventListener('click', () => galleryDialog.close());

// Clique fora da imagem (no fundo escuro) fecha
galleryDialog.addEventListener('click', (e) => {
    if (e.target === galleryDialog) galleryDialog.close();
});

// Dispara ao fechar por qualquer caminho: botão, fundo ou tecla Esc
galleryDialog.addEventListener('close', () => {
    galleryImg.removeAttribute('src');
    lockScroll(false);
});

document.querySelectorAll('.galeria__item').forEach(item => {
    const img = item.querySelector('.galeria__img');
    item.setAttribute('aria-label', `Ampliar imagem: ${img.alt}`);
    item.addEventListener('click', () => openGallery(img));
});

// ==================== CONTADOR DAS ESTATÍSTICAS ====================
function animateCounter(element) {
    const text = element.textContent.trim();          // ex.: "5000+", "100%"
    const target = parseInt(text, 10);
    const suffix = text.replace(/^\d+/, '');          // ex.: "+", "%"
    if (!target) return;

    const duration = 1800;
    const start = performance.now();
    const easeOutCubic = t => 1 - Math.pow(1 - t, 3); // desacelera no final

    const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        element.textContent = Math.round(target * easeOutCubic(progress)) + suffix;
        if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

if (!prefersReducedMotion) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            animateCounter(entry.target);
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.hero__stat-number').forEach(el => statsObserver.observe(el));
}

// ==================== ANO NO RODAPÉ ====================
document.getElementById('year').textContent = new Date().getFullYear();
