/*
 * Small-screen site menu.
 *
 * Loaded in <head> without `defer` on purpose: the class below must be on <html>
 * before the first paint, or the header would draw tall and then snap shut.
 * Without JavaScript the class is never set and the header keeps its wrapped
 * link list (see "Site menu" in css/style.css), so every page stays navigable.
 */
document.documentElement.classList.add('has-nav-js');

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');

    // Skip link: the first Tab stop, jumping past the header to the page's content.
    if (header && !document.querySelector('.skip-link')) {
        let target = document.getElementById('content') || header.nextElementSibling;
        while (target && target.tagName === 'SCRIPT') target = target.nextElementSibling;
        if (target) {
            if (!target.id) target.id = 'content';
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
            const skip = document.createElement('a');
            skip.className = 'skip-link';
            skip.href = '#' + target.id;
            skip.textContent = 'Skip to content';
            document.body.insertBefore(skip, document.body.firstChild);
        }
    }

    const container = header && header.querySelector('.header-container');
    const nav = container && container.querySelector('nav');
    if (!nav) return;

    if (!nav.id) nav.id = 'site-nav';
    nav.setAttribute('aria-label', 'Main');

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'nav-toggle';
    button.setAttribute('aria-controls', nav.id);
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open menu');
    button.innerHTML = '<span class="nav-toggle-bars" aria-hidden="true"><span></span><span></span><span></span></span>';
    container.insertBefore(button, nav);

    const wide = window.matchMedia('(min-width: 1200px)');

    const setOpen = (open) => {
        header.classList.toggle('nav-open', open);
        document.documentElement.classList.toggle('nav-locked', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    button.addEventListener('click', () => {
        setOpen(!header.classList.contains('nav-open'));
    });

    // Following a link (including an in-page anchor) closes the menu.
    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('nav-open')) {
            setOpen(false);
            button.focus();
        }
    });

    // Rotating a tablet or widening the window past the breakpoint resets the menu.
    wide.addEventListener('change', (event) => {
        if (event.matches) setOpen(false);
    });
});
