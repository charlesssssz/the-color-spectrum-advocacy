document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const open = mainNav.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
            menuToggle.innerHTML = open
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });

        mainNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Open navigation');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }

    const searchOverlay = document.querySelector('.search-overlay');
    const searchButton = document.querySelector('.search-btn');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.querySelector('#site-search');
    const searchResults = document.querySelector('.search-results');

    const searchablePages = [
        { title: 'Home', url: 'index.html', terms: 'home youth advocacy civic engagement' },
        { title: 'About Us', url: 'about-us.html', terms: 'mission vision story team values' },
        { title: 'Youth Empowerment', url: 'youth-empowerment.html', terms: 'youth leadership skills advocacy programs' },
        { title: 'Voters Education', url: 'voters-education.html', terms: 'voter education ballot registration election' },
        { title: 'Join Us', url: 'join-us.html', terms: 'join volunteer form involvement' }
    ];

    const setSearchOpen = (open) => {
        if (!searchOverlay) return;
        searchOverlay.classList.toggle('open', open);
        searchOverlay.setAttribute('aria-hidden', String(!open));
        if (open) {
            setTimeout(() => searchInput?.focus(), 100);
        }
    };

    searchButton?.addEventListener('click', () => setSearchOpen(true));
    searchClose?.addEventListener('click', () => setSearchOpen(false));
    searchOverlay?.addEventListener('click', (event) => {
        if (event.target === searchOverlay) setSearchOpen(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setSearchOpen(false);
    });

    searchInput?.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) {
            searchResults.innerHTML = '';
            return;
        }
        const matches = searchablePages.filter((page) =>
            `${page.title} ${page.terms}`.toLowerCase().includes(query)
        );
        searchResults.innerHTML = matches.length
            ? matches.map((page) => `<a href="${page.url}">${page.title}<i class="fas fa-arrow-right" aria-hidden="true"></i></a>`).join('')
            : '<p>No matching pages found.</p>';
    });

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const element = entry.target;
            const target = Number(element.dataset.counter);
            const decimals = Number(element.dataset.decimals || 0);
            const suffix = element.dataset.suffix || '';
            const duration = 900;
            const startTime = performance.now();

            const updateCounter = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                element.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
                if (progress < 1) requestAnimationFrame(updateCounter);
            };

            requestAnimationFrame(updateCounter);
            observer.unobserve(element);
        });
    }, { threshold: 0.45 });

    document.querySelectorAll('[data-counter]').forEach((counter) => counterObserver.observe(counter));

    const backToTop = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => {
        backToTop?.classList.toggle('visible', window.scrollY > 650);
    }, { passive: true });
    backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        const input = newsletterForm.querySelector('input');
        const button = newsletterForm.querySelector('button');
        if (!input?.checkValidity()) return;
        button.textContent = 'Signed Up!';
        input.value = '';
        setTimeout(() => {
            button.textContent = 'Sign Up';
        }, 2500);
    });

    document.querySelectorAll('.accordion-item, .challenge-accordion').forEach((item) => {
        item.addEventListener('toggle', () => {
            if (!item.open) return;
            document.querySelectorAll('.accordion-item, .challenge-accordion').forEach((other) => {
                if (other !== item) other.open = false;
            });
        });
    });
});
