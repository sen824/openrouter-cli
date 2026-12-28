export const categories = ['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Appliances', 'Books'];

const make = (id, category, emoji, title, mrp, price, rating, stock, description) =>
  ({ id, category, emoji, title, mrp, price, rating, stock, description });

export const products = [
  make(1, 'Electronics', '🎧', 'Wireless over-ear headphones', 4999, 2499, 4.3, 12, '40-hour battery, soft cushions and a built-in mic.'),
  make(2, 'Electronics', '📱', '5G smartphone, 128 GB', 19999, 16499, 4.1, 3, '6.5-inch display, 50 MP camera and 5000 mAh battery.'),
  make(3, 'Electronics', '⌚', 'Fitness smartwatch', 5999, 1999, 3.9, 0, 'Heart-rate and sleep tracking with 7-day battery.'),
  make(4, 'Fashion', '👟', 'Running shoes', 3499, 1799, 4.2, 20, 'Lightweight mesh upper with cushioned sole.'),
  make(5, 'Fashion', '🧥', 'Winter puffer jacket', 3999, 2199, 4.4, 8, 'Water-resistant shell with warm filling.'),
  make(6, 'Home & Kitchen', '🍳', 'Non-stick frying pan', 1299, 749, 4.0, 30, '24 cm pan that works on gas and induction.'),
  make(7, 'Home & Kitchen', '🛏️', 'Cotton double bedsheet set', 1999, 899, 3.8, 15, 'One bedsheet and two pillow covers.'),
  make(8, 'Appliances', '🫖', 'Electric kettle, 1.5 L', 1499, 849, 4.3, 25, 'Auto shut-off and stainless steel body.'),
  make(9, 'Appliances', '🌀', 'Table fan', 2499, 1899, 4.0, 5, 'Three speeds with quiet operation.'),
  make(10, 'Books', '📘', 'JavaScript practice handbook', 699, 449, 4.6, 40, 'Exercises from basics to async code.'),
  make(11, 'Books', '📕', 'Mountain stories anthology', 499, 299, 4.5, 2, 'Short fiction set in the hills.'),
];
