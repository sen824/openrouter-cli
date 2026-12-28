import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import CategoryBar from './components/CategoryBar.jsx';
import ProductCard from './components/ProductCard.jsx';
import QuickViewModal from './components/QuickViewModal.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import { products } from './data/products.js';

const KEY = 'shopkart-cart';

// Saved carts can be stale or corrupt, so keep only valid entries
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    const clean = {};
    for (const p of products) {
      const qty = Math.min(Math.floor(Number(saved[p.id])), p.stock);
      if (qty > 0) clean[p.id] = qty;
    }
    return clean;
  } catch {
    return {};
  }
}

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [cart, setCart] = useState(loadCart);
  const [viewing, setViewing] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* storage blocked */ }
  }, [cart]);

  const setQty = (id, qty) => setCart((prev) => {
    const next = { ...prev };
    const max = products.find((p) => p.id === id).stock;
    if (qty <= 0) delete next[id];
    else next[id] = Math.min(qty, max);
    return next;
  });
  const add = (p) => setQty(p.id, (cart[p.id] || 0) + 1);

  const term = query.trim().toLowerCase();
  const visible = products.filter((p) =>
    (category === 'All' || p.category === category) && p.title.toLowerCase().includes(term));
  if (sort === 'low') visible.sort((a, b) => a.price - b.price);
  if (sort === 'high') visible.sort((a, b) => b.price - a.price);

  const items = products.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <Header query={query} onQuery={setQuery} count={count} onCart={() => setCartOpen(true)} />
      <CategoryBar active={category} onSelect={setCategory} />
      <main>
        <div className="toolbar">
          <span role="status">{visible.length} products</span>
          <label>Sort by{' '}
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </label>
        </div>
        {visible.length === 0 && <p>No products match. Try another word or pick All.</p>}
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} inCart={cart[p.id] || 0} onAdd={add} onView={setViewing} />
          ))}
        </div>
      </main>
      {viewing && <QuickViewModal product={viewing} inCart={cart[viewing.id] || 0} onAdd={add} onClose={() => setViewing(null)} />}
      {cartOpen && <CartDrawer items={items} onChange={setQty} onClose={() => setCartOpen(false)}
        onCheckout={() => { setCartOpen(false); setCheckingOut(true); }} />}
      {checkingOut && <CheckoutModal items={items} onPlaced={() => setCart({})} onClose={() => setCheckingOut(false)} />}
    </>
  );
}
