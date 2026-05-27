/**
 * AURELIA NOIR – UNIFIED APP v4.0
 * Cart, wishlist, filtering, pagination, theme, custom cursor,
 * scroll animations, product parallax, sidebar spring, etc.
 */

/* ───────── 1. THEME ENGINE ───────── */
const ThemeEngine = {
    init() {
        const savedTheme = localStorage.getItem('an_theme') || 'night';
        this.applyTheme(savedTheme);
        window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
            if (!localStorage.getItem('an_theme')) this.applyTheme(e.matches ? 'day' : 'night');
        });
    },
    applyTheme(theme) {
        if (theme === 'day') document.body.classList.add('light-mode');
        else document.body.classList.remove('light-mode');
        this.updateIcons(theme);
    },
    toggle() {
        const isDay = document.body.classList.contains('light-mode');
        const newTheme = isDay ? 'night' : 'day';
        localStorage.setItem('an_theme', newTheme);
        this.applyTheme(newTheme);
    },
    updateIcons(theme) {
        const sunIcon = document.querySelector('.theme-icon-sun');
        const moonIcon = document.querySelector('.theme-icon-moon');
        const label = document.querySelector('.theme-label');
        if (sunIcon && moonIcon) {
            if (theme === 'day') {
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
                if (label) label.textContent = 'Day';
            } else {
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
                if (label) label.textContent = 'Night';
            }
        }
    }
};
ThemeEngine.init();
window.toggleTheme = () => ThemeEngine.toggle();

/* ───────── 2. CORE ENGINE (cart, wishlist, products) ───────── */
class AureliaEngine {
    constructor() {
        this.products = [];
        this.cart = JSON.parse(localStorage.getItem('an_cart')) || [];
        this.wishlist = JSON.parse(localStorage.getItem('an_wishlist')) || [];
        this.currentFilter = 'all';
        this.currentPage = 1;
        this.itemsPerPage = 8;
        this.filteredProducts = [];
    }

    async init() {
        try {
            const response = await fetch('/src/website/products.json');
            const data = await response.json();
            this.products = data.products;
            this.filteredProducts = [...this.products];
            this.updateUI();
            this.setupEventListeners();
            return true;
        } catch (error) {
            console.error('AureliaEngine: Failed to load products.', error);
            this.products = [];
            return false;
        }
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;
        const existing = this.cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity += 1;
        } else {
            this.cart.push({ ...product, quantity: 1, cartId: Date.now() });
        }
        this.saveState();
        this.updateUI();
        this.showToast(`${product.name} added to cart`);
    }

    updateQuantity(productId, delta) {
        const item = this.cart.find(i => i.id === productId);
        if (item) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) {
                this.removeFromCart(productId, true);
            } else {
                item.quantity = newQty;
                this.saveState();
                this.updateUI();
            }
        }
    }

    removeFromCart(productId, removeAll = false) {
        const index = this.cart.findIndex(item => item.id === productId);
        if (index === -1) return;
        if (!removeAll && this.cart[index].quantity > 1) {
            this.cart[index].quantity -= 1;
        } else {
            this.cart.splice(index, 1);
        }
        this.saveState();
        this.updateUI();
    }

    toggleWishlist(productId) {
        const index = this.wishlist.findIndex(p => p.id === productId);
        if (index > -1) {
            this.wishlist.splice(index, 1);
            this.showToast('Removed from wishlist');
        } else {
            const product = this.products.find(p => p.id === productId);
            if (product) {
                this.wishlist.push(product);
                this.showToast('Added to wishlist');
            }
        }
        this.saveState();
        this.updateUI();
    }

    saveState() {
        localStorage.setItem('an_cart', JSON.stringify(this.cart));
        localStorage.setItem('an_wishlist', JSON.stringify(this.wishlist));
    }

    setFilter(category) {
        this.currentFilter = category;
        this.currentPage = 1;
        this.filteredProducts = category === 'all'
            ? [...this.products]
            : this.products.filter(p => p.category === category);
        this.renderProductGrid();
    }

    loadMore() {
        this.currentPage++;
        this.renderProductGrid();
    }

    updateUI() {
        this.renderCart();
        this.renderWishlist();
        this.updateCounts();
        this.renderProductGrid();
    }

    renderProductGrid(containerId = 'product-grid') {
        const grid = document.getElementById(containerId);
        if (!grid) return;
        const start = 0;
        const end = this.currentPage * this.itemsPerPage;
        const paginated = this.filteredProducts.slice(start, end);
        const loadMoreBtn = document.getElementById('load-more-btn');
        if (loadMoreBtn) {
            const hasMore = paginated.length < this.filteredProducts.length;
            loadMoreBtn.classList.toggle('hidden', !hasMore);
        }
        grid.innerHTML = paginated.map(p => this.createProductHTML(p)).join('');
        if (window.lucide) lucide.createIcons();
    }

    renderProductGridWithData(productsArray, containerId = 'product-grid') {
        const grid = document.getElementById(containerId);
        if (!grid) return;
        grid.innerHTML = productsArray.map(p => this.createProductHTML(p)).join('');
        if (window.lucide) lucide.createIcons();
    }

    createProductHTML(p) {
        return `
            <div class="product-card group">
                <div class="product-image-container aspect-[3/4] mb-6 relative overflow-hidden bg-gray-100">
                    <a href="product-details.html?id=${p.id}">
                        <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    </a>
                    <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div class="absolute bottom-4 left-4 right-4 translate-y-10 group-hover:translate-y-0 transition-transform duration-500 flex gap-2">
                        <button onclick="engine.addToCart('${p.id}')" class="flex-1 bg-white text-black py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-gold hover:text-white transition-colors">
                            Add to Cart
                        </button>
                        <button onclick="engine.toggleWishlist('${p.id}')" class="w-12 bg-white text-black flex items-center justify-center hover:bg-gold hover:text-white transition-colors">
                            <i data-lucide="heart" class="w-4 h-4"></i>
                        </button>
                    </div>
                    ${p.isNew ? '<span class="absolute top-4 left-4 bg-gold text-white px-3 py-1 text-[9px] uppercase tracking-widest font-bold">New</span>' : ''}
                </div>
                <div class="text-center px-2">
                    <a href="product-details.html?id=${p.id}">
                        <h3 class="text-sm uppercase tracking-widest mb-2 font-medium hover:text-gold transition-colors">${p.name}</h3>
                    </a>
                    <p class="text-gold font-serif text-lg">$${p.price.toLocaleString()}</p>
                </div>
            </div>
        `;
    }

    renderCart() {
        const container = document.getElementById('cart-items');
        if (!container) return;
        if (this.cart.length === 0) {
            container.innerHTML = '<div class="py-20 text-center text-gray-400 uppercase tracking-widest text-xs">Your collection is empty</div>';
            return;
        }
        container.innerHTML = this.cart.map(item => `
            <div class="flex gap-4 items-center py-6 border-b border-gold/10" data-id="${item.id}">
                <div class="w-20 h-24 bg-gray-100 flex-shrink-0">
                    <img src="${item.image}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1">
                    <h4 class="text-xs uppercase tracking-widest mb-1 font-bold">${item.name}</h4>
                    <p class="text-gold font-serif">$${item.price.toLocaleString()}</p>
                    <div class="flex items-center gap-2 mt-2">
                        <button onclick="engine.updateQuantity('${item.id}', -1)" class="w-6 h-6 border border-gold/30 text-gold hover:bg-gold hover:text-black">-</button>
                        <span class="text-sm">${item.quantity}</span>
                        <button onclick="engine.updateQuantity('${item.id}', 1)" class="w-6 h-6 border border-gold/30 text-gold hover:bg-gold hover:text-black">+</button>
                    </div>
                </div>
                <button onclick="engine.removeFromCart('${item.id}', true)" class="text-gray-400 hover:text-gold transition">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>
        `).join('');
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const totalEl = document.getElementById('cart-total');
        if (totalEl) totalEl.textContent = `$${total.toLocaleString()}`;
        if (window.lucide) lucide.createIcons();
    }

    renderWishlist() {
        const container = document.getElementById('wishlist-items');
        if (!container) return;
        if (this.wishlist.length === 0) {
            container.innerHTML = '<div class="py-20 text-center text-gray-400 uppercase tracking-widest text-xs">Your wishlist is empty</div>';
            return;
        }
        container.innerHTML = this.wishlist.map(p => `
            <div class="flex gap-4 items-center py-6 border-b border-gold/10">
                <div class="w-20 h-24 bg-gray-100 flex-shrink-0">
                    <img src="${p.image}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1">
                    <h4 class="text-xs uppercase tracking-widest mb-1 font-bold">${p.name}</h4>
                    <p class="text-gold font-serif">$${p.price.toLocaleString()}</p>
                </div>
                <button onclick="engine.addToCart('${p.id}')" class="text-xs uppercase tracking-widest font-bold text-gold hover:text-white transition">Add</button>
                <button onclick="engine.toggleWishlist('${p.id}')" class="text-gray-400 hover:text-gold transition">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>
        `).join('');
        if (window.lucide) lucide.createIcons();
    }

    updateCounts() {
        const cartCount = document.querySelectorAll('.cart-count');
        const wishlistCount = document.querySelectorAll('.wishlist-count');
        const totalItems = this.cart.reduce((sum, i) => sum + i.quantity, 0);
        cartCount.forEach(el => el.textContent = totalItems);
        wishlistCount.forEach(el => el.textContent = this.wishlist.length);
    }

    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-8 right-8 bg-gold text-white px-8 py-4 z-[2000] text-xs uppercase tracking-[0.2em] font-bold shadow-2xl animate-fade-in';
        toast.innerHTML = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            toast.style.transition = 'all 0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    setupEventListeners() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active', 'bg-gold', 'text-black'));
                btn.classList.add('active', 'bg-gold', 'text-black');
                this.setFilter(btn.dataset.filter);
            });
        });
        const loadBtn = document.getElementById('load-more-btn');
        if (loadBtn) loadBtn.addEventListener('click', () => this.loadMore());
    }
}

window.engine = new AureliaEngine();
document.addEventListener('DOMContentLoaded', () => window.engine.init());

/* ───────── 3. ADVANCED UI/UX INTERACTIONS ───────── */
document.addEventListener('DOMContentLoaded', () => {
    // Preloader
    if (!sessionStorage.getItem('an_visited')) {
        const preloader = document.createElement('div');
        preloader.id = 'preloader';
        preloader.className = 'fixed inset-0 z-[9999] bg-black flex items-center justify-center';
        preloader.innerHTML = '<h1 class="text-gold font-serif text-4xl md:text-6xl animate-fade-in">AURELIA NOIR</h1>';
        document.body.appendChild(preloader);
        sessionStorage.setItem('an_visited', 'true');
        window.addEventListener('load', () => {
            gsap.to('#preloader', { opacity: 0, duration: 0.8, delay: 1.2, onComplete: () => document.getElementById('preloader')?.remove() });
        });
    }

    // Custom Cursor
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.2, ease: 'power2.out' });
    });
    const hoverTargets = 'a, button, .btn-gold, .filter-btn, .product-card, .sidebar-panel button';
    document.querySelectorAll(hoverTargets).forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Progress Bar
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const bar = document.getElementById('progress-bar');
        if (bar) bar.style.width = scrolled + '%';
    });

    // Hero tilt
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 8;
            const y = (e.clientY / window.innerHeight - 0.5) * 8;
            gsap.to(heroVideo, { x, y, duration: 0.8, ease: 'power2.out' });
        });
    }

    // ScrollTrigger sections
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        const sections = document.querySelectorAll('section:not(#shop)');
        sections.forEach((sec, i) => {
            gsap.from(sec, {
                scrollTrigger: { trigger: sec, start: 'top 85%', toggleActions: 'play none none reverse' },
                opacity: 0, y: 60, duration: 1, ease: 'power2.out', delay: i * 0.1
            });
        });
        gsap.from('.product-card', {
            scrollTrigger: { trigger: '#product-grid', start: 'top 75%' },
            y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out'
        });
        document.querySelectorAll('.stagger-text').forEach(el => {
            const words = el.textContent.split(' ');
            el.innerHTML = words.map(word => `<span class="word"><span class="char">${word.split('').join('</span><span class="char">')}</span></span>`).join(' ');
            gsap.from(el.querySelectorAll('.char'), {
                scrollTrigger: { trigger: el, start: 'top 80%' },
                opacity: 0, y: 20, duration: 0.4, stagger: 0.03, ease: 'power2.out'
            });
        });
    }

    // Product parallax
    document.querySelectorAll('.product-card').forEach(card => {
        const img = card.querySelector('img');
        if (!img) return;
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.to(img, { x: x * 12, y: y * 12, duration: 0.5, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(img, { x: 0, y: 0, duration: 0.5, ease: 'power2.out' });
        });
    });

    // Sidebar spring
    window.toggleCart = () => {
        const sidebar = document.getElementById('cart-sidebar');
        if (!sidebar) return;
        const isOpen = !sidebar.classList.contains('translate-x-full');
        if (isOpen) {
            gsap.to(sidebar, { x: '100%', duration: 0.6, ease: 'power3.inOut' });
            sidebar.classList.add('translate-x-full');
        } else {
            sidebar.classList.remove('translate-x-full');
            gsap.fromTo(sidebar, { x: '100%' }, { x: '0%', duration: 0.6, ease: 'power3.out' });
        }
    };
    window.toggleWishlist = () => {
        const sidebar = document.getElementById('wishlist-sidebar');
        if (!sidebar) return;
        const isOpen = !sidebar.classList.contains('translate-x-full');
        if (isOpen) {
            gsap.to(sidebar, { x: '100%', duration: 0.6, ease: 'power3.inOut' });
            sidebar.classList.add('translate-x-full');
        } else {
            sidebar.classList.remove('translate-x-full');
            gsap.fromTo(sidebar, { x: '100%' }, { x: '0%', duration: 0.6, ease: 'power3.out' });
        }
    };

    // Smooth page transitions
    document.querySelectorAll('a:not([target]):not([href^="#"]):not([href^="javascript"])').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.endsWith('.html')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                gsap.to('body', { opacity: 0, duration: 0.4, onComplete: () => { window.location = href; } });
            });
        }
    });
    window.addEventListener('pageshow', () => {
        gsap.fromTo('body', { opacity: 0 }, { opacity: 1, duration: 0.4 });
    });

    // Magnetic buttons
    const buttons = document.querySelectorAll('.btn-gold, button:not([onclick*="toggle"])');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        });
    });

    // Navbar scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
        let lastScrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            if (currentScrollY > 50) {
                navbar.classList.add('py-2', 'shadow-2xl');
                navbar.classList.remove('py-4');
            } else {
                navbar.classList.add('py-4');
                navbar.classList.remove('py-2', 'shadow-2xl');
            }
            lastScrollY = currentScrollY;
        });
    }

    // Search
    window.toggleSearch = () => {
        const modal = document.getElementById('search-modal');
        if (!modal) return;
        modal.classList.toggle('hidden');
        if (!modal.classList.contains('hidden')) {
            modal.querySelector('input')?.focus();
        }
    };
    const searchInput = document.querySelector('#search-modal input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            if (!window.engine) return;
            const filtered = window.engine.products.filter(p =>
                p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
            );
            window.engine.renderProductGridWithData(filtered);
        });
    }

    // Checkout
    window.toggleCheckout = () => {
        const modal = document.getElementById('checkout-modal');
        if (!modal) return;
        if (modal.classList.contains('hidden')) {
            if (!window.engine || window.engine.cart.length === 0) {
                alert('Your cart is empty');
                return;
            }
            modal.classList.remove('hidden');
            document.getElementById('cart-sidebar')?.classList.add('translate-x-full');
            const total = window.engine.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            document.getElementById('checkout-total').innerText = `$${total.toLocaleString()}`;
        } else {
            modal.classList.add('hidden');
        }
    };
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            if (!window.engine || window.engine.cart.length === 0) {
                e.preventDefault();
                alert('Your cart is empty.');
                return;
            }
            const total = window.engine.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const summary = window.engine.cart.map(item => `${item.name} (x${item.quantity})`).join(', ');
            document.getElementById('order-summary-input').value = summary;
            document.getElementById('total-amount-input').value = total.toFixed(2);
        });
    }

    window.toggleMobileMenu = () => {
        const menu = document.getElementById('mobile-menu');
        if (menu) menu.classList.toggle('active');
    };
});
