// ─── Carrito de compras ───────────────────────────────────────────────────────

class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.whatsappNumber = '584120000000';
    }

    loadCart()  { const s = localStorage.getItem('ccj-cart'); return s ? JSON.parse(s) : []; }
    saveCart()  { localStorage.setItem('ccj-cart', JSON.stringify(this.items)); this.updateUI(); }

    addItem(product) {
        const existing = this.items.find(i => i.id === product.id);
        if (existing) {
            existing.quantity  += 1;
            existing.price     = product.price;   // precio recalculado
            existing.priceBS   = product.priceBS;
        } else {
            this.items.push({ id: product.id, name: product.name, price: product.price,
                              priceBS: product.priceBS, image: product.image, quantity: 1 });
        }
        this.saveCart();
        this.showToast(`✅ ${product.name} agregado al carrito`);
        this.animateBadge();
    }

    removeItem(id)                { const i = this.items.find(x => x.id === id); this.items = this.items.filter(x => x.id !== id); this.saveCart(); if (i) this.showToast(`🗑️ ${i.name} eliminado`); }
    incrementQuantity(id)         { const i = this.items.find(x => x.id === id); if (i) { i.quantity++; this.saveCart(); } }
    decrementQuantity(id)         { const i = this.items.find(x => x.id === id); if (!i) return; i.quantity > 1 ? (i.quantity--, this.saveCart()) : this.removeItem(id); }
    getTotalItems()               { return this.items.reduce((t, i) => t + i.quantity, 0); }
    getTotalPriceUSD()            { return this.items.reduce((t, i) => t + i.price * i.quantity, 0); }
    getTotalPriceBS()             { return this.items.reduce((t, i) => t + (i.priceBS || i.price * getExchangeRate()) * i.quantity, 0); }
    clearCart()                   { this.items = []; this.saveCart(); this.showToast('🗑️ Carrito vaciado'); }

    generateWhatsAppMessage() {
        if (!this.items.length) return '';
        let m = '🛒 *PEDIDO - Compras con Jhon*\n\n📦 *Productos:*\n';
        this.items.forEach((item, idx) => {
            m += `${idx+1}. ${item.name}\n`;
            m += `   • Cantidad: ${item.quantity}\n`;
            m += `   • Precio: $${item.price.toFixed(2)} | Bs ${(item.priceBS || item.price * getExchangeRate()).toFixed(2)}\n`;
            m += `   • Subtotal: $${(item.price * item.quantity).toFixed(2)}\n\n`;
        });
        m += `💰 *TOTAL USD: $${this.getTotalPriceUSD().toFixed(2)}*\n`;
        m += `💵 *TOTAL Bs:  Bs ${this.getTotalPriceBS().toFixed(2)}*\n\n`;
        m += `💱 Tasa usada: ${getExchangeRate().toFixed(2)} Bs/USD\n\n`;
        m += '✅ Confirmo mi pedido y deseo recibirlo.';
        return encodeURIComponent(m);
    }

    sendOrder() {
        if (!this.items.length) { this.showToast('⚠️ El carrito está vacío'); return; }
        window.open(`https://wa.me/${this.whatsappNumber}?text=${this.generateWhatsAppMessage()}`, '_blank');
        this.showToast('📱 Abriendo WhatsApp...');
    }

    updateUI() {
        this.updateBadges();
        this.renderCartItems();
        this.updateTotal();
        this.updateCheckoutButton();
    }

    updateBadges() {
        const n = this.getTotalItems();
        document.querySelectorAll('#cartBadge, #navBadge').forEach(b => {
            b.textContent = n;
            b.style.display = n > 0 ? 'block' : 'none';
        });
    }

    renderCartItems() {
        const container = document.getElementById('cartItems');
        if (!this.items.length) {
            container.innerHTML = `<div class="empty-cart"><p>Tu carrito está vacío</p><p class="empty-cart-subtitle">¡Agrega productos para comenzar!</p></div>`;
            return;
        }
        container.innerHTML = this.items.map(item => {
            const bs = item.priceBS || item.price * getExchangeRate();
            return `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} <span class="cart-item-price-bs">Bs ${bs.toFixed(2)}</span></div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="cart.decrementQuantity(${item.id})">−</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="cart.incrementQuantity(${item.id})">+</button>
                        <button class="remove-btn" onclick="cart.removeItem(${item.id})">Eliminar</button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    updateTotal() {
        const usd = document.getElementById('totalAmount');
        const bs  = document.getElementById('totalAmountBS');
        if (usd) usd.textContent = `$${this.getTotalPriceUSD().toFixed(2)}`;
        if (bs)  bs.textContent  = `Bs ${this.getTotalPriceBS().toFixed(2)}`;
    }

    updateCheckoutButton() {
        const btn = document.getElementById('checkoutBtn');
        if (btn) btn.disabled = !this.items.length;
    }

    showToast(msg) {
        const t = document.getElementById('toast');
        t.textContent = msg;
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 3000);
    }

    animateBadge() {
        document.querySelectorAll('.cart-badge, .nav-badge').forEach(b => {
            b.classList.add('pulse');
            setTimeout(() => b.classList.remove('pulse'), 300);
        });
    }
}

const cart = new ShoppingCart();
