import { useState } from 'react';
import { PRODUCTS } from './data/products';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartView from './components/CartView';

export default function App() {
  const [vista, setVista] = useState('catalogo');
  const [rubroFiltro, setRubroFiltro] = useState('');

  const productosVisibles = rubroFiltro
    ? PRODUCTS.filter((p) => p.rubro === rubroFiltro)
    : PRODUCTS;

  return (
    <>
      <Navbar vista={vista} onCambiarVista={setVista} />

      <main className="page-shell">
        {vista === 'catalogo' ? (
          <section className="page-section">
            <h1>Termo &amp; Frío — Catálogo (React)</h1>
            <p>
              Combo Contraste Térmico: combinando al menos 1 ítem de <strong>Sauna</strong> y 1 de{' '}
              <strong>Heladería</strong>, tenés <strong>10% de descuento</strong>.
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', marginBlock: '1rem' }}>
              <button
                type="button"
                className={rubroFiltro === '' ? 'btn btn-primary' : 'btn btn-secondary'}
                onClick={() => setRubroFiltro('')}
              >
                Todos
              </button>
              <button
                type="button"
                className={rubroFiltro === 'sauna' ? 'btn btn-primary' : 'btn btn-secondary'}
                onClick={() => setRubroFiltro('sauna')}
              >
                Sauna
              </button>
              <button
                type="button"
                className={rubroFiltro === 'heladeria' ? 'btn btn-primary' : 'btn btn-secondary'}
                onClick={() => setRubroFiltro('heladeria')}
              >
                Heladería
              </button>
            </div>

            <ul className="catalog-grid">
              {productosVisibles.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </ul>
          </section>
        ) : (
          <CartView onVolver={() => setVista('catalogo')} />
        )}
      </main>
    </>
  );
}
