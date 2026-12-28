import { rupees, discount, stockLabel } from '../utils/format.js';

export default function ProductCard({ product: p, inCart, onAdd, onView }) {
  const soldOut = p.stock === 0;
  const maxed = !soldOut && inCart >= p.stock;
  return (
    <article className="card">
      <button className="visual" onClick={() => onView(p)} aria-label={`Quick view: ${p.title}`}>
        <span aria-hidden="true">{p.emoji}</span>
        <small>Quick view</small>
      </button>
      <h3>{p.title}</h3>
      <div><span className="rating">{p.rating.toFixed(1)} ★</span></div>
      <div className="prices">
        <strong>{rupees(p.price)}</strong>
        <s>{rupees(p.mrp)}</s>
        <em>{discount(p.mrp, p.price)}% off</em>
      </div>
      <p className={p.stock <= 5 ? 'low' : 'ok'}>{stockLabel(p.stock)}</p>
      <button className="add" disabled={soldOut || maxed} onClick={() => onAdd(p)}>
        {soldOut ? 'Sold out' : maxed ? 'All stock in cart' : 'Add to Cart'}
      </button>
    </article>
  );
}
