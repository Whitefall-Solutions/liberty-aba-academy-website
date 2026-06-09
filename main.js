const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
});

const toggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
    });
});

const successModal = document.getElementById('success-modal');
const modalClose = document.getElementById('modal-close');

if (new URLSearchParams(window.location.search).get('submitted') === 'true') {
    successModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    history.replaceState(null, '', window.location.pathname + '#contact');
}

function closeModal() {
    successModal.setAttribute('hidden', '');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
successModal.addEventListener('click', e => {
    if (e.target === successModal) closeModal();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !successModal.hasAttribute('hidden')) closeModal();
});

// Testimonial carousel
(function () {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dot');
    if (slides.length < 2) return;

    let current = 0;
    let timer;

    function goTo(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    function advance() {
        goTo(current + 1);
    }

    function startTimer() {
        timer = setInterval(advance, 6000);
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            clearInterval(timer);
            goTo(i);
            startTimer();
        });
    });

    startTimer();
}());

// Banner statement reveal — words one at a time, then the second line
(function () {
    const overlay = document.querySelector('.banner-overlay');
    if (!overlay) return;

    const words = overlay.querySelectorAll('.lpg-word');
    const line2 = overlay.querySelector('.banner-line2');
    if (!words.length || !line2) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
        words.forEach(word => word.classList.add('is-visible'));
        line2.classList.add('is-visible');
        return;
    }

    const startDelay = 400;   // pause before the first word appears
    const wordGap = 550;      // time between each word

    requestAnimationFrame(() => {
        words.forEach((word, i) => {
            setTimeout(() => word.classList.add('is-visible'), startDelay + i * wordGap);
        });
        // Second line appears once the third word (the last) has landed
        setTimeout(() => line2.classList.add('is-visible'), startDelay + words.length * wordGap);
    });
}());

const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', () => {
    const digits = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    let formatted = '';
    if (digits.length > 0) formatted = '(' + digits.slice(0, 3);
    if (digits.length >= 4) formatted += ') ' + digits.slice(3, 6);
    if (digits.length >= 7) formatted += '-' + digits.slice(6, 10);
    phoneInput.value = formatted;
});
