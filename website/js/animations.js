// ============================================
// GSAP ANIMATIONS ENGINE
// ============================================

// Register Plugins
if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

const AureliaNoirAnimations = {
    // 1. Initial Section Animations
    initSections: function() {
        console.log('Initializing Section Animations...');
        this.animateHero();
        this.animateCategories();
        this.animateProducts();
        this.animateAbout();
        this.animateNavbar();
    },

    animateHero: function() {
        const tl = gsap.timeline();
        tl.from(".hero-title", { y: 80, opacity: 0, duration: 1, ease: "power3.out" })
          .from(".hero-subtitle", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
          .from(".hero-cta", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
          .from(".hero-image", { x: 50, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.8");
    },

    animateCategories: function() {
        gsap.from(".categories-title", { 
            scrollTrigger: { trigger: "#categories", start: "top 85%" }, 
            y: 30, opacity: 0, duration: 0.8 
        });
        gsap.from(".category-scroll-card", { 
            scrollTrigger: { trigger: "#categories", start: "top 80%", toggleActions: "play none none reverse" }, 
            x: 50, opacity: 0, duration: 0.6, stagger: 0.1 
        });
    },

    animateProducts: function() {
        gsap.from(".products-title", { 
            scrollTrigger: { trigger: "#products", start: "top 85%" }, 
            y: 30, opacity: 0, duration: 0.8 
        });
    },

    animateAbout: function() {
        gsap.from(".about-image", { scrollTrigger: { trigger: "#about", start: "top 80%" }, x: -50, opacity: 0, duration: 1 });
        gsap.from(".about-content > *", { 
            scrollTrigger: { trigger: "#about", start: "top 80%" }, 
            y: 20, opacity: 0, duration: 0.6, stagger: 0.2 
        });
    },

    animateNavbar: function() {
        const nav = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) nav.classList.add('navbar-scrolled');
            else nav.classList.remove('navbar-scrolled');
        });
    },

    // 2. Interaction Animations (Called by App)
    animateModalOpen: function() {
        gsap.fromTo('#modal-content', { scale: 0.9, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" });
        gsap.fromTo('.modal-info > *', { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.05, delay: 0.2 });
    },

    initProductCards: function() {
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                const img = card.querySelector('.product-image');
                if (img) gsap.to(img, { scale: 1.08, duration: 0.4 });
                gsap.to(card.querySelectorAll('.quick-view-btn, .add-to-cart-card-btn'), { opacity: 1, y: 0, duration: 0.3, stagger: 0.05 });
            });
            card.addEventListener('mouseleave', () => {
                const img = card.querySelector('.product-image');
                if (img) gsap.to(img, { scale: 1, duration: 0.4 });
                gsap.to(card.querySelectorAll('.quick-view-btn, .add-to-cart-card-btn'), { opacity: 0, y: 15, duration: 0.3 });
            });
        });
    },

    // 3. Cart Feedback Animations
    playCartSuccess: function() {
        const btn = document.getElementById('cart-btn');
        const badge = document.getElementById('cart-count');
        if (!btn) return;

        const tl = gsap.timeline();
        tl.to(btn, { scale: 1.3, duration: 0.2, yoyo: true, repeat: 1 })
          .to(btn, { rotation: 10, duration: 0.1, yoyo: true, repeat: 3 }, 0);
        
        if (badge) {
            gsap.fromTo(badge, { scale: 1 }, { scale: 1.6, duration: 0.2, ease: "back.out(2)", onComplete: () => gsap.to(badge, { scale: 1, duration: 0.3 }) });
        }
    },

    createFlyingProduct: function(product, button) {
        if (!button) return;
        const rect = button.getBoundingClientRect();
        const cartBtn = document.getElementById('cart-btn');
        const cartRect = cartBtn.getBoundingClientRect();
        
        const flyer = document.createElement('div');
        flyer.className = 'flying-product';
        flyer.innerHTML = `<img src="${product.image}" style="width:60px;height:60px;object-fit:cover;border-radius:8px;">`;
        flyer.style.left = `${rect.left}px`;
        flyer.style.top = `${rect.top}px`;
        document.body.appendChild(flyer);
        
        gsap.to(flyer, {
            x: cartRect.left - rect.left,
            y: cartRect.top - rect.top,
            scale: 0.1,
            opacity: 0.5,
            duration: 0.8,
            ease: "power2.inOut",
            onComplete: () => {
                flyer.remove();
                this.createParticles(cartRect.left + 20, cartRect.top + 20);
            }
        });
    },

    createParticles: function(x, y) {
        for (let i = 0; i < 8; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = `${x}px`; p.style.top = `${y}px`;
            p.style.background = '#8b5cf6';
            p.style.width = p.style.height = '6px';
            document.body.appendChild(p);
            
            gsap.to(p, {
                x: (Math.random() - 0.5) * 100,
                y: (Math.random() - 0.5) * 100,
                opacity: 0,
                scale: 0,
                duration: 0.8,
                onComplete: () => p.remove()
            });
        }
    }
};
