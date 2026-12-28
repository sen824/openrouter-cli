import { useEffect, useRef } from 'react';
import ProductCard from './ProductCard.jsx';

export default function QuickViewModal({ product, inCart, onAdd, onClose }) {
  const ref = useRef(null);
  // Native dialog gives focus trapping and Escape to close
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} className="modal" onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-body">
        <button className="close" onClick={onClose}>Close</button>
        <ProductCard product={product} inCart={inCart} onAdd={onAdd} onView={() => {}} />
        <p>{product.description}</p>
        <p>Category: {product.category}</p>
      </div>
    </dialog>
  );
}
