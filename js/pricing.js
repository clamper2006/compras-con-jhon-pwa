// ─── Motor de precios dinámicos ───────────────────────────────────────────────

const MARGINS = {
    "Básicos":      0.18,
    "Proteínas":    0.22,
    "Limpieza":     0.25,
    "Snacks":       0.28,
    "Refrigerados": 0.20,
};

const SECURITY_FEE = 0.03; // USD fijo por producto

const DEFAULT_EXCHANGE_RATE = 38;

// ─── Gestión de configuración (localStorage) ─────────────────────────────────

function getExchangeRate() {
    return parseFloat(localStorage.getItem('ccj_exchange_rate')) || DEFAULT_EXCHANGE_RATE;
}

function setExchangeRate(rate) {
    const r = parseFloat(rate);
    if (isNaN(r) || r <= 0) return false;
    localStorage.setItem('ccj_exchange_rate', r);
    return true;
}

function getGlobalMarginOverride() {
    const v = localStorage.getItem('ccj_global_margin');
    return v !== null ? parseFloat(v) : null;
}

function setGlobalMarginOverride(margin) {
    const m = parseFloat(margin);
    if (isNaN(m) || m < 0) return false;
    localStorage.setItem('ccj_global_margin', m);
    return true;
}

function clearGlobalMarginOverride() {
    localStorage.removeItem('ccj_global_margin');
}

// ─── Cálculo de precio ────────────────────────────────────────────────────────

/**
 * Calcula precioVentaUSD = basePriceUSD × (1 + margen) + 0.03
 * @param {Object} product  - producto con basePriceUSD y category
 * @returns {{ usd: number, bs: number, margin: number, rate: number }}
 */
function calcPrice(product) {
    const globalOverride = getGlobalMarginOverride();
    const margin = globalOverride !== null ? globalOverride : (MARGINS[product.category] ?? 0.18);
    const usd    = product.basePriceUSD * (1 + margin) + SECURITY_FEE;
    const rate   = getExchangeRate();
    const bs     = usd * rate;
    return { usd, bs, margin, rate };
}
