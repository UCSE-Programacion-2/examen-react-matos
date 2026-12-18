# Evaluación Práctica React — Termo & Frío (Matos)

La interfaz (`Navbar`, `ProductCard`, `CartView` y los estilos del proyecto) ya está armada y conectada al hook `useCart()`.

## Consigna y Puntaje (Total: 100 pts)

1. **Montaje del Provider en `src/main.jsx` — 10 pts**
   - Importar `CartProvider` desde `./context/CartContext.jsx` y envolver `<App />`.
2. **Estructura del Context y Hook en `src/context/CartContext.jsx` — 15 pts**
   - Exponer el estado y las acciones mediante `CartContext.Provider` y el custom hook `useCart()`.
3. **Persistencia en `localStorage` — 20 pts**
   - Guardar el carrito en `localStorage` y recuperarlo correctamente al iniciar.
   - **Prueba clave:** al agregar productos y presionar `F5`, el carrito y el contador del header deben mantenerse intactos.
4. **Acciones del Carrito (inmutabilidad y `stock`) — 30 pts**
   - `addToCart(producto)` (**10 pts**): agrega 1 unidad o incrementa la cantidad si ya existe, sin superar `producto.stock`.
   - `updateQty(id, delta)` (**10 pts**): suma o resta `delta` (`+1` / `−1`) manteniendo la cantidad entre `1` y `item.stock`.
   - `removeItem(id)` y `clearCart()` (**10 pts**): elimina un producto puntual o vacía todo el carrito.
5. **Estado derivado y Combo Contraste Térmico (−10%) — 25 pts**
   - Calcular `totalItems` (total de unidades), `subtotal` (`price * cantidad`), `comboActivo` (`true` si hay al menos 1 ítem de rubro `'sauna'` y 1 de `'heladeria'`), `descuento` (`Math.round(subtotal * 0.1)` si `comboActivo`, sino `0`) y `total` (`subtotal - descuento`).

## Cómo ejecutar
```bash
npm install
npm run dev
```
