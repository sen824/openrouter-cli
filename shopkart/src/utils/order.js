export const FREE_DELIVERY_FROM = 999;
export const DELIVERY_FEE = 49;

export function totals(items) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}

// Accepts spaces, hyphens and an optional +91 or leading 0
export const cleanPhone = (v) => v.replace(/[\s-]/g, '').replace(/^(\+91|0)(?=\d{10}$)/, '');

export function validate({ name, phone, address, payment }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!phone.trim()) errors.phone = 'Enter your phone number.';
  else if (!/^[6-9]\d{9}$/.test(cleanPhone(phone))) errors.phone = 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.';
  if (!address.trim()) errors.address = 'Enter your delivery address.';
  else if (address.trim().length < 15 || !/\b[1-9]\d{2}\s?\d{3}\b/.test(address)) errors.address = 'Enter the full address, including a 6-digit PIN code.';
  if (!payment) errors.payment = 'Choose a payment method.';
  return errors;
}
