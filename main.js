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

const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', () => {
    const digits = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    let formatted = '';
    if (digits.length > 0) formatted = '(' + digits.slice(0, 3);
    if (digits.length >= 4) formatted += ') ' + digits.slice(3, 6);
    if (digits.length >= 7) formatted += '-' + digits.slice(6, 10);
    phoneInput.value = formatted;
});
