import { useEffect, useRef } from 'react';
import { rupees } from '../utils/format.js';

export default function CartDrawer({ items, onChange, onCheckout, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const saved = items.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0);
  return (
    <dialog ref={ref} className="drawer" onClose={onClose}>
      <button className="close" onClick={onClose}>Close</button>
      <h2>Your cart</h2>
      {items.length === 0 && <p>Your cart is empty. Close this and add a product.</p>}
      {items.map((i) => (
        <div className="row" key={i.id}>
          <span>{i.emoji} {i.title}<br /><b>{rupees(i.price * i.qty)}</b></span>
          <span className="qty">
            <button onClick={() => onChange(i.id, i.qty - 1)} aria-label={`Remove one ${i.title}`}>−</button>
            {i.qty}
            <button onClick={() => onChange(i.id, i.qty + 1)} disabled={i.qty >= i.stock} aria-label={`Add one ${i.title}`}>+</button>
          </span>
        </div>
      ))}
      {items.length > 0 && (
        <>
          <h3>Total: {rupees(total)}</h3>
          <p className="ok">You save {rupees(saved)}</p>
          <button className="add checkout-btn" onClick={onCheckout}>Proceed to Checkout</button>
        </>
      )}
    </dialog>
  );
}
