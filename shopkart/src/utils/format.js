export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
export const discount = (mrp, price) => Math.round(((mrp - price) / mrp) * 100);
export const stockLabel = (stock) =>
  stock === 0 ? 'Out of stock' : stock <= 5 ? `Only ${stock} left` : 'In stock';
