export default function Header({ query, onQuery, count, onCart }) {
  return (
    <header className="header">
      <div className="logo">Shop<span>Kart</span></div>
      <input type="search" value={query} onChange={(e) => onQuery(e.target.value)}
        placeholder="Search for products" aria-label="Search for products" />
      <button className="cart-btn" onClick={onCart}>
        🛒 Cart <b aria-label={`${count} items`}>{count}</b>
      </button>
    </header>
  );
}
