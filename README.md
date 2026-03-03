# 🛒 Compras con Jhon v2

## Cómo cambiar la tasa de cambio
1. Haz **triple-click** sobre el logo `🛒 Compras con Jhon` en el header.
2. Se abre el **Panel Administrador**.
3. Modifica el campo **"Tasa de cambio"** (Bs por 1 USD). Por defecto: `38`.
4. Presiona **Guardar**. La tasa se almacena en `localStorage` y los precios se recalculan al instante.

## Cómo cambiar el margen
- En el Panel Admin, campo **"Margen global %"**:
  - Pon un número (ej: `20`) para aplicar ese margen a **todos** los productos.
  - Déjalo **vacío** y guarda para volver a los márgenes por categoría.
- Botón **Resetear** limpia el campo (equivale a vacío).

## Márgenes por categoría (valores por defecto)
| Categoría    | Margen |
|--------------|--------|
| Básicos      | 18 %   |
| Proteínas    | 22 %   |
| Limpieza     | 25 %   |
| Snacks       | 28 %   |
| Refrigerados | 20 %   |

## Algoritmo de precio

```
precioVentaUSD = basePriceUSD × (1 + margen) + 0.03
precioVentaBs  = precioVentaUSD × tasaDeCambio
```

- `basePriceUSD` → definido en `js/products.js`
- `margen` → por categoría o margen global (Panel Admin)
- `0.03` → fondo de seguridad fijo en USD
- `tasaDeCambio` → configurable desde Panel Admin, guardado en `localStorage`

## Estructura de archivos
```
compras-con-jhon/
├── index.html
├── manifest.json
├── service-worker.js
├── css/styles.css
├── js/
│   ├── products.js   ← 30 productos con basePriceUSD
│   ├── pricing.js    ← motor de precios y tasa
│   ├── cart.js       ← carrito
│   └── app.js        ← lógica UI + panel admin
└── assets/
    ├── icon-192.png
    └── icon-512.png
```

## Notas
- La tasa y el margen global se guardan automáticamente en `localStorage`.
- El carrito muestra precio en **USD** y **Bs** simultáneamente.
- El mensaje de WhatsApp incluye ambos precios y la tasa usada.
