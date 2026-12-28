import { categories } from '../data/products.js';

export default function CategoryBar({ active, onSelect }) {
  return (
    <nav className="categories" aria-label="Categories">
      {categories.map((c) => (
        <button key={c} aria-pressed={active === c} onClick={() => onSelect(c)}>{c}</button>
      ))}
    </nav>
  );
}
