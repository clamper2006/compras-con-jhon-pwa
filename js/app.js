// ─── App principal ────────────────────────────────────────────────────────────

class App {
    constructor() {
        this.currentCategory = 'all';
        this._logoClicks = 0;
        this._logoTimer  = null;
        this.init();
    }

    init() {
        this.renderProducts();
        this.setupEventListeners();
        cart.updateUI();
        this.checkInstallPrompt();
        this.showExchangeRateBanner();
    }

    // ── Mostrar tasa activa ──────────────────────────────────────────────────
    showExchangeRateBanner() {
        const el = document.getElementById('rateBanner');
        if (el) el.textContent = `💱 Tasa: 1 USD = ${getExchangeRate().toFixed(2)} Bs`;
    }

    // ── Renderizar grid de productos ─────────────────────────────────────────
    renderProducts(category = 'all') {
        const grid = document.getElementById('productsGrid');
        const list = getProductsByCategory(category);

        if (list.length === 0) {
            grid.innerHTML = `
                <div style="grid-column:1/-1;text-align:center;padding:3rem;color:white;">
                    <p style="font-size:1.5rem;margin-bottom:.5rem;">😕 No hay productos</p>
                    <p>No se encontraron productos en esta categoría</p>
                </div>`;
            return;
        }

        grid.innerHTML = list.map(p => {
            const { usd, bs } = calcPrice(p);
            return `
            <div class="product-card" data-id="${p.id}">
                <div class="product-image">${p.image}</div>
                <div class="product-info">
                    <div class="product-category">${p.category}</div>
                    <h3 class="product-name">${p.name}</h3>
                    <p class="product-description">${p.description}</p>
                    <div class="product-footer">
                        <div class="price-block">
                            <span class="product-price">$${usd.toFixed(2)}</span>
                            <span class="product-price-bs">Bs ${bs.toFixed(2)}</span>
                        </div>
                        <button class="btn-add-to-cart" onclick="app.addToCart(${p.id})">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 5v14M5 12h14"/>
                            </svg>
                            Agregar
                        </button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    // ── Agregar al carrito ───────────────────────────────────────────────────
    addToCart(productId) {
        const product = getProductById(productId);
        if (product) {
            const { usd, bs } = calcPrice(product);
            cart.addItem({ ...product, price: usd, priceBS: bs });
        }
    }

    // ── Event listeners ──────────────────────────────────────────────────────
    setupEventListeners() {
        // Categorías
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentCategory = e.target.getAttribute('data-category');
                this.renderProducts(this.currentCategory);
            });
        });

        // Carrito
        const cartSidebar = document.getElementById('cartSidebar');
        const overlay     = document.getElementById('overlay');
        const openCart    = () => { cartSidebar.classList.add('active'); overlay.classList.add('active'); document.body.style.overflow = 'hidden'; };
        const closeCart   = () => { cartSidebar.classList.remove('active'); overlay.classList.remove('active'); document.body.style.overflow = ''; };

        document.getElementById('cartBtn').addEventListener('click', openCart);
        document.getElementById('bottomCartBtn').addEventListener('click', openCart);
        document.getElementById('closeCartBtn').addEventListener('click', closeCart);
        overlay.addEventListener('click', closeCart);
        document.getElementById('checkoutBtn').addEventListener('click', () => cart.sendOrder());
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

        // Triple-click en logo → panel admin
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.addEventListener('click', () => {
                this._logoClicks++;
                clearTimeout(this._logoTimer);
                this._logoTimer = setTimeout(() => { this._logoClicks = 0; }, 600);
                if (this._logoClicks >= 3) {
                    this._logoClicks = 0;
                    this.openAdminPanel();
                }
            });
        }

        // Panel admin – guardar cambios
        document.getElementById('adminSaveBtn')?.addEventListener('click', () => this.saveAdminChanges());
        document.getElementById('adminCancelBtn')?.addEventListener('click', () => this.closeAdminPanel());
        document.getElementById('adminMarginReset')?.addEventListener('click', () => {
            document.getElementById('adminMarginInput').value = '';
        });
    }

    // ── Panel Admin ──────────────────────────────────────────────────────────
    openAdminPanel() {
        const panel = document.getElementById('adminPanel');
        if (!panel) return;
        document.getElementById('adminRateInput').value = getExchangeRate();
        const mo = getGlobalMarginOverride();
        document.getElementById('adminMarginInput').value = mo !== null ? (mo * 100).toFixed(0) : '';
        panel.classList.add('active');
        document.getElementById('overlay').classList.add('active');
    }

    closeAdminPanel() {
        document.getElementById('adminPanel')?.classList.remove('active');
        const anyActive = document.getElementById('cartSidebar').classList.contains('active');
        if (!anyActive) document.getElementById('overlay').classList.remove('active');
    }

    saveAdminChanges() {
        const rateVal   = document.getElementById('adminRateInput').value;
        const marginVal = document.getElementById('adminMarginInput').value;

        let msg = [];
        if (rateVal && setExchangeRate(rateVal))        msg.push(`✅ Tasa → ${parseFloat(rateVal).toFixed(2)} Bs`);
        if (marginVal !== '') {
            if (setGlobalMarginOverride(parseFloat(marginVal) / 100)) msg.push(`✅ Margen → ${marginVal}%`);
        } else {
            clearGlobalMarginOverride();
            msg.push('✅ Márgenes por categoría restaurados');
        }

        this.closeAdminPanel();
        this.renderProducts(this.currentCategory);
        this.showExchangeRateBanner();
        cart.showToast(msg.join(' | ') || '✅ Cambios guardados');
        cart.updateUI();
    }

    // ── PWA install ──────────────────────────────────────────────────────────
    checkInstallPrompt() {
        let deferredPrompt;
        window.addEventListener('beforeinstallprompt', e => {
            e.preventDefault();
            deferredPrompt = e;
            this.showInstallButton(deferredPrompt);
        });
        window.addEventListener('appinstalled', () => {
            cart.showToast('✅ App instalada correctamente');
        });
    }

    showInstallButton(deferredPrompt) {
        if (localStorage.getItem('install-prompt-shown')) return;
        setTimeout(() => {
            if (confirm('¿Deseas instalar "Compras con Jhon" en tu dispositivo?')) {
                deferredPrompt?.prompt();
                deferredPrompt?.userChoice.then(() => {
                    localStorage.setItem('install-prompt-shown', 'true');
                });
            } else {
                localStorage.setItem('install-prompt-shown', 'true');
            }
        }, 3000);
    }
}

// ── Bootstrap ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => { window.app = new App(); });

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
        .then(r => console.log('✅ SW registrado:', r.scope))
        .catch(e => console.log('❌ SW error:', e));
}
