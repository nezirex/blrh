import { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { ProductCard } from './components/ProductCard';
import { Footer } from './components/Footer';
import { Product } from './products';
import './index.css';

interface FilterItem {
  label: string;
  value: string;
}

function parsePrice(priceStr: string): number {
  return parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0;
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<FilterItem[]>([{ label: 'All', value: 'all' }]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || []);
        setFilters(data.filters || [{ label: 'All', value: 'all' }]);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return products;
    if (activeFilter === 'under500') return products.filter(p => parsePrice(p.price) < 500);
    return products.filter(p => p.category === activeFilter);
  }, [activeFilter, products]);

  return (
    <>
      <Header />

      <section className="hero">
        <div className="hero-inner">
          <p className="hero-eyebrow">Handpicked for you</p>
          <h2 className="hero-heading">
            The Best Deals on <span>Amazon India</span>
          </h2>
          <p className="hero-sub">
            Every product is personally researched and vetted. Real value, not random recommendations.
          </p>
        </div>
      </section>

      <Filters active={activeFilter} onChange={setActiveFilter} filters={filters} />

      <main className="main">
        <div className="section-header">
          <h2 className="section-title">
            {activeFilter === 'all' ? 'All Products' :
             activeFilter === 'under500' ? 'Under ₹500' :
             activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)}
          </h2>
          <span className="product-count">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </span>
        </div>

        {loading ? (
          <div className="empty-state">
            <div className="empty-state-icon">⏳</div>
            <h3>Loading products…</h3>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h3>No products found</h3>
                <p>Try a different filter category</p>
              </div>
            ) : (
              filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        )}
      </main>

      <Footer />

      <div className="sticky-cta">
        <button
          className="sticky-cta-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑ Browse All Deals
        </button>
      </div>
    </>
  );
}
