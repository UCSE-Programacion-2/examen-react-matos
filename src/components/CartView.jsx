import { useCart } from '../context/CartContext';
import { formatPrice } from './ProductCard';

export default function CartView({ onVolver }) {
  const { cart, subtotal, descuento, total, comboActivo, updateQty, removeItem, clearCart } =
    useCart();

  return (
    <section className="page-section">
      <h1>Tu Carrito</h1>

      {cart.length === 0 ? (
        <div className="panel">
          <p>Tu carrito está vacío. Agregá productos del catálogo para comenzar.</p>
          <button type="button" className="btn btn-primary" onClick={onVolver}>
            Volver al catálogo
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt="" width="96" height="62" />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{formatPrice(item.price)} c/u</p>
                </div>

                <div className="quantity">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={item.cantidad <= 1}
                    onClick={() => updateQty(item.id, -1)}
                    aria-label={`Restar unidad de ${item.name}`}
                  >
                    −
                  </button>
                  <span>{item.cantidad}</span>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={item.cantidad >= item.stock}
                    onClick={() => updateQty(item.id, 1)}
                    aria-label={`Sumar unidad de ${item.name}`}
                  >
                    +
                  </button>
                </div>

                <strong>{formatPrice(item.price * item.cantidad)}</strong>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => removeItem(item.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          <aside className="cart-summary panel">
            <h2>Resumen</h2>
            <p>Subtotal: {formatPrice(subtotal)}</p>
            <p>
              Combo Contraste Térmico (−10%):{' '}
              {comboActivo ? `−${formatPrice(descuento)}` : 'No aplicado'}
            </p>
            <p>
              <strong>Total: {formatPrice(total)}</strong>
            </p>
            <button type="button" className="btn btn-secondary" onClick={clearCart}>
              Vaciar carrito
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
