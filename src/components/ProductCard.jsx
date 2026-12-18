import { useCart } from '../context/CartContext';

const RUBRO_LABELS = {
  sauna: 'Sauna',
  heladeria: 'Heladería',
};

const TEMPERATURA_LABELS = {
  calor: 'Calor',
  frio: 'Frío',
};

export function formatPrice(valor) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(valor);
}

export default function ProductCard({ product }) {
  const { cart, addToCart } = useCart();
  const enCarrito = cart.find((item) => item.id === product._id)?.cantidad ?? 0;
  const sinStock = enCarrito >= product.stock;

  return (
    <li>
      <article className="card">
        <img
          className="card-image"
          src={product.image}
          alt={`Ilustración de ${product.name}`}
          width="400"
          height="260"
          loading="lazy"
        />

        <div className="card-body">
          <span className={`badge badge-${product.rubro}`}>
            {RUBRO_LABELS[product.rubro] ?? product.rubro}
          </span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <ul className="card-attributes">
            <li>{product.duracionOPeso}</li>
            <li>{TEMPERATURA_LABELS[product.temperaturaModo]}</li>
            {product.aptoSinTACC && <li>Sin TACC</li>}
            <li>Stock: {product.stock}</li>
          </ul>

          <p className="card-price">{formatPrice(product.price)}</p>

          <div className="card-actions">
            <button
              type="button"
              className="btn btn-primary"
              disabled={sinStock}
              onClick={() => addToCart(product)}
            >
              {sinStock ? 'Stock máximo' : 'Agregar al carrito'}
            </button>
          </div>
        </div>
      </article>
    </li>
  );
}
