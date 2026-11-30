// Load sequence: hero elements fade in once fonts and layout are ready.
const root = document.documentElement;
root.classList.add('js');
window.addEventListener('DOMContentLoaded', () => {
    requestAnimationFrame(() => root.classList.add('loaded'));
});

// Theme toggle (initial theme is set inline in <head> to avoid a flash).
const themeToggle = document.getElementById('theme-toggle');

function syncThemeLabel() {
    const dark = root.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    syncThemeLabel();
});
syncThemeLabel();

// Mobile menu.
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.hidden = !open;
}

menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});
mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNav.hidden) {
        setMenu(false);
        menuToggle.focus();
    }
});

// Header rule appears once the page scrolls.
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Placeholder links (href="#") shouldn't jump to the top while real URLs are pending.
document.querySelectorAll('a.todo-link[href="#"]').forEach((link) => {
    link.addEventListener('click', (e) => e.preventDefault());
});

document.getElementById('year').textContent = new Date().getFullYear();
