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

const submitted = new URLSearchParams(window.location.search).get('submitted');
if (submitted === 'true' || submitted === 'career') {
    if (submitted === 'career') {
        document.getElementById('modal-title').textContent = 'Application Received!';
        successModal.querySelector('.modal-body').textContent =
            'Thanks for your interest in joining Liberty ABA Academy. Our team will review your application and be in touch soon.';
    }
    successModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    history.replaceState(null, '', window.location.pathname + (submitted === 'career' ? '' : '#contact'));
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

// Careers application modal
(function () {
    const modal = document.getElementById('careers-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('careers-modal-close');
    const openers = document.querySelectorAll('[data-careers-open]');
    let lastFocused = null;

    function open(e) {
        if (e) e.preventDefault();
        lastFocused = document.activeElement;
        modal.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function close() {
        modal.setAttribute('hidden', '');
        document.body.style.overflow = '';
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    openers.forEach(el => el.addEventListener('click', open));
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => {
        if (e.target === modal) close();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !modal.hasAttribute('hidden')) close();
    });
}());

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

// Facility carousel
(function () {
    const carousel = document.querySelector('.facility-carousel');
    if (!carousel) return;

    const slides = Array.from(carousel.querySelectorAll('.facility-slide'));
    const thumbs = Array.from(carousel.querySelectorAll('.facility-thumb'));
    const thumbRail = carousel.querySelector('.facility-thumbs');
    const prevBtn = carousel.querySelector('.facility-arrow--prev');
    const nextBtn = carousel.querySelector('.facility-arrow--next');
    const counter = carousel.querySelector('.facility-counter-current');
    if (slides.length < 2) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const INTERVAL = 6000;
    let current = 0;
    let timer = null;

    function render() {
        slides.forEach((slide, i) => {
            const active = i === current;
            slide.classList.toggle('is-active', active);
            slide.setAttribute('aria-hidden', String(!active));
        });
        thumbs.forEach((thumb, i) => {
            const active = i === current;
            thumb.classList.toggle('is-active', active);
            thumb.setAttribute('aria-current', String(active));
        });
        if (counter) counter.textContent = String(current + 1);

        const activeThumb = thumbs[current];
        if (thumbRail && activeThumb) {
            thumbRail.scrollTo({
                left: activeThumb.offsetLeft - (thumbRail.clientWidth - activeThumb.clientWidth) / 2,
                behavior: reduceMotion ? 'auto' : 'smooth'
            });
        }
    }

    function goTo(index) {
        current = (index + slides.length) % slides.length;
        render();
    }

    function stopTimer() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    function startTimer() {
        if (reduceMotion) return;
        stopTimer();
        timer = setInterval(() => goTo(current + 1), INTERVAL);
    }

    function step(delta) {
        goTo(current + delta);
        startTimer();
    }

    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));
    thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => {
        goTo(i);
        startTimer();
    }));

    carousel.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            step(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            step(1);
        }
    });

    carousel.addEventListener('mouseenter', stopTimer);
    carousel.addEventListener('mouseleave', startTimer);
    carousel.addEventListener('focusin', stopTimer);
    carousel.addEventListener('focusout', startTimer);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopTimer();
        else startTimer();
    });

    render();
    startTimer();
}());

function attachPhoneFormat(input) {
    if (!input) return;
    input.addEventListener('input', () => {
        const digits = input.value.replace(/\D/g, '').slice(0, 10);
        let formatted = '';
        if (digits.length > 0) formatted = '(' + digits.slice(0, 3);
        if (digits.length >= 4) formatted += ') ' + digits.slice(3, 6);
        if (digits.length >= 7) formatted += '-' + digits.slice(6, 10);
        input.value = formatted;
    });
}

attachPhoneFormat(document.getElementById('phone'));
attachPhoneFormat(document.getElementById('applicant-phone'));
