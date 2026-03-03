// Base de datos de productos – Mercado venezolano
const products = [
    // BÁSICOS
    { id: 1,  name: "Harina PAN",          basePriceUSD: 1.25, category: "Básicos",      description: "Harina de maíz precocida 1kg",        image: "🌽" },
    { id: 2,  name: "Arroz 1kg",           basePriceUSD: 1.10, category: "Básicos",      description: "Arroz blanco de primera calidad",      image: "🍚" },
    { id: 3,  name: "Pasta 1kg",           basePriceUSD: 1.30, category: "Básicos",      description: "Pasta tipo espagueti 1kg",             image: "🍝" },
    { id: 4,  name: "Azúcar 1kg",          basePriceUSD: 1.20, category: "Básicos",      description: "Azúcar refinada blanca 1kg",           image: "🍬" },
    { id: 5,  name: "Aceite 1L",           basePriceUSD: 2.80, category: "Básicos",      description: "Aceite vegetal para cocinar 1L",       image: "🫙" },
    { id: 6,  name: "Leche en polvo 900g", basePriceUSD: 6.50, category: "Básicos",      description: "Leche en polvo entera 900g",           image: "🥛" },
    { id: 7,  name: "Leche líquida 1L",    basePriceUSD: 1.50, category: "Básicos",      description: "Leche pasteurizada entera 1L",         image: "🍼" },
    { id: 8,  name: "Café 250g",           basePriceUSD: 3.80, category: "Básicos",      description: "Café molido 250g",                     image: "☕" },
    { id: 9,  name: "Margarina",           basePriceUSD: 1.90, category: "Básicos",      description: "Margarina vegetal 500g",               image: "🧈" },
    { id: 10, name: "Salsa de tomate",     basePriceUSD: 1.40, category: "Básicos",      description: "Salsa de tomate en sachet 200g",       image: "🍅" },
    { id: 11, name: "Mayonesa",            basePriceUSD: 2.50, category: "Básicos",      description: "Mayonesa clásica 400g",                image: "🥫" },
    { id: 12, name: "Harina de trigo",     basePriceUSD: 1.40, category: "Básicos",      description: "Harina de trigo todo uso 1kg",         image: "🌾" },
    { id: 13, name: "Sal 1kg",             basePriceUSD: 0.80, category: "Básicos",      description: "Sal de mesa refinada 1kg",             image: "🧂" },
    { id: 14, name: "Caraotas 1kg",        basePriceUSD: 1.70, category: "Básicos",      description: "Caraotas negras secas 1kg",            image: "🫘" },
    { id: 15, name: "Lentejas 1kg",        basePriceUSD: 1.60, category: "Básicos",      description: "Lentejas secas 1kg",                   image: "🟤" },
    // PROTEÍNAS
    { id: 16, name: "Atún en lata",        basePriceUSD: 1.60, category: "Proteínas",    description: "Atún en aceite 170g",                  image: "🐟" },
    { id: 17, name: "Sardinas",            basePriceUSD: 1.20, category: "Proteínas",    description: "Sardinas en salsa de tomate 425g",     image: "🐠" },
    { id: 18, name: "Huevos cartón",       basePriceUSD: 4.00, category: "Proteínas",    description: "Huevos de gallina cartón x30",         image: "🥚" },
    { id: 19, name: "Pollo entero",        basePriceUSD: 4.50, category: "Proteínas",    description: "Pollo entero fresco aprox 2kg",        image: "🍗" },
    { id: 20, name: "Carne molida 1kg",    basePriceUSD: 6.80, category: "Proteínas",    description: "Carne molida de res 1kg",              image: "🥩" },
    // REFRIGERADOS
    { id: 21, name: "Queso blanco 1kg",    basePriceUSD: 5.50, category: "Refrigerados", description: "Queso blanco duro 1kg",                image: "🧀" },
    { id: 22, name: "Jamón 1kg",           basePriceUSD: 6.00, category: "Refrigerados", description: "Jamón de pierna 1kg",                  image: "🥓" },
    { id: 23, name: "Pan de sandwich",     basePriceUSD: 2.20, category: "Refrigerados", description: "Pan de molde tipo sandwich",           image: "🍞" },
    // LIMPIEZA
    { id: 24, name: "Papel higiénico",     basePriceUSD: 3.50, category: "Limpieza",     description: "Papel higiénico doble hoja x4 rollos", image: "🧻" },
    { id: 25, name: "Detergente",          basePriceUSD: 4.20, category: "Limpieza",     description: "Detergente en polvo 1kg",              image: "🧺" },
    { id: 26, name: "Jabón de baño",       basePriceUSD: 0.90, category: "Limpieza",     description: "Jabón de baño x3 unidades",            image: "🧼" },
    { id: 27, name: "Champú",              basePriceUSD: 4.00, category: "Limpieza",     description: "Champú 400ml",                         image: "🚿" },
    // SNACKS
    { id: 28, name: "Galletas",            basePriceUSD: 1.50, category: "Snacks",       description: "Galletas de soda 320g",                image: "🍪" },
    { id: 29, name: "Refresco 2L",         basePriceUSD: 2.00, category: "Snacks",       description: "Refresco cola 2 litros",               image: "🥤" },
    { id: 30, name: "Agua mineral",        basePriceUSD: 1.00, category: "Snacks",       description: "Agua mineral sin gas 1.5L",            image: "💧" },
];

function getAllProducts()            { return products; }
function getProductsByCategory(cat)  { return cat === 'all' ? products : products.filter(p => p.category === cat); }
function getProductById(id)          { return products.find(p => p.id === id); }
function searchProducts(query) {
    const q = query.toLowerCase();
    return products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
}
