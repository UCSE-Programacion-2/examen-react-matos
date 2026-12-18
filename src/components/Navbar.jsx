import { useCart } from '../context/CartContext';

export default function Navbar({ vista, onCambiarVista }) {
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <a
        className="brand"
        href="#catalogo"
        onClick={(e) => {
          e.preventDefault();
          onCambiarVista('catalogo');
        }}
      >
        <img src="/assets/logo.svg" alt="" width="40" height="40" />
        Termo &amp; Frío
      </a>

      <nav aria-label="Principal">
        <ul className="nav-list">
          <li>
            <button
              type="button"
              className="nav-link"
              aria-current={vista === 'catalogo' ? 'page' : undefined}
              onClick={() => onCambiarVista('catalogo')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
            >
              Catálogo
            </button>
          </li>
          <li>
            <button
              type="button"
              className="nav-link"
              aria-current={vista === 'carrito' ? 'page' : undefined}
              onClick={() => onCambiarVista('carrito')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
            >
              Carrito <span className="cart-count">{totalItems}</span>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
