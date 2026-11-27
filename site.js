(() => {
    const menuToggle = document.querySelector('.menu-toggle');
    const primaryNav = document.getElementById('primary-nav');

    if (menuToggle && primaryNav) {
        const closeMenu = () => {
            primaryNav.classList.remove('is-open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open menu');
        };

        menuToggle.addEventListener('click', () => {
            const isOpen = primaryNav.classList.toggle('is-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        });

        primaryNav.addEventListener('click', (event) => {
            if (event.target.closest('a')) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        });
    }

    const updateCartCounts = () => {
        const serializedCart = localStorage.getItem('rvb_cart');
        const cart = serializedCart ? JSON.parse(serializedCart) : [];

        if (!Array.isArray(cart)) {
            console.error('The saved cart data is invalid.');
            return;
        }

        const count = cart.reduce((total, item) => {
            const quantity = Number(item && item.qty);
            return total + (Number.isFinite(quantity) && quantity > 0 ? quantity : 0);
        }, 0);

        document.querySelectorAll('.cart-count').forEach((badge) => {
            badge.textContent = String(count);
        });
    };

    updateCartCounts();
    window.addEventListener('storage', (event) => {
        if (event.key === 'rvb_cart') {
            updateCartCounts();
        }
    });
    window.addEventListener('rvb:cart-updated', updateCartCounts);
})();
