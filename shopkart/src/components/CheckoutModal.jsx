import { useEffect, useRef, useState } from 'react';
import { rupees } from '../utils/format.js';
import { totals, validate, cleanPhone } from '../utils/order.js';

const METHODS = ['UPI', 'Card', 'Cash on Delivery'];
const FIELDS = [
  { id: 'name', label: 'Customer name', autoComplete: 'name' },
  { id: 'phone', label: 'Phone number', autoComplete: 'tel', type: 'tel' },
  { id: 'address', label: 'Delivery address with PIN code', autoComplete: 'street-address', multiline: true },
];

function Summary({ items }) {
  const { subtotal, delivery, total } = totals(items);
  return (
    <div className="summary">
      {items.map((i) => (
        <p key={i.id}><span>{i.title} × {i.qty}</span><span>{rupees(i.price * i.qty)}</span></p>
      ))}
      <p><span>Subtotal</span><span>{rupees(subtotal)}</span></p>
      <p><span>Delivery</span><span>{delivery ? rupees(delivery) : 'Free'}</span></p>
      <p><strong>Total</strong><strong>{rupees(total)}</strong></p>
    </div>
  );
}

export default function CheckoutModal({ items, onPlaced, onClose }) {
  const ref = useRef(null);
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: '' });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.target.querySelector(`[name="${first}"]`).focus();
      return;
    }
    // Keep a snapshot, because the cart is emptied next
    setOrder({ ...form, id: `SK-${Date.now().toString(36).toUpperCase()}`, items });
    onPlaced();
  };

  const error = (key) => errors[key] && <span className="error" id={`${key}-error`} role="alert">{errors[key]}</span>;

  return (
    <dialog ref={ref} className="modal checkout" onClose={onClose}>
      <div className="modal-body">
        <button type="button" className="close" onClick={onClose}>Close</button>
        {order ? (
          <>
            <h2>Order placed</h2>
            <p>Order ID: <b>{order.id}</b></p>
            <p>{order.name.trim()}, {cleanPhone(order.phone)}</p>
            <p>{order.address}</p>
            <p>Payment method: {order.payment}. This is a demo, so no money was charged.</p>
            <Summary items={order.items} />
            <button className="add" onClick={onClose}>Continue shopping</button>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2>Checkout</h2>
            {FIELDS.map((f) => {
              const Tag = f.multiline ? 'textarea' : 'input';
              return (
                <label key={f.id} className="field">{f.label}
                  <Tag name={f.id} type={f.type} autoComplete={f.autoComplete} value={form[f.id]} onChange={change}
                    aria-invalid={!!errors[f.id]} aria-describedby={errors[f.id] ? `${f.id}-error` : undefined} />
                  {error(f.id)}
                </label>
              );
            })}
            <fieldset aria-describedby={errors.payment ? 'payment-error' : undefined}>
              <legend>Payment method</legend>
              {METHODS.map((m) => (
                <label key={m}><input type="radio" name="payment" value={m} checked={form.payment === m} onChange={change} /> {m}</label>
              ))}
              {error('payment')}
            </fieldset>
            <Summary items={items} />
            <button type="submit" className="add">Place order</button>
          </form>
        )}
      </div>
    </dialog>
  );
}
