export function formatPrice(price, symbol = '₹') {
  if (typeof price !== 'number' || Number.isNaN(price)) {
    return null;
  }
  return `${symbol}${new Intl.NumberFormat('en-IN').format(price)}`;
}

export function buildWhatsAppUrl(phoneNumber, message = '') {
  if (!phoneNumber) {
    return null;
  }
  const digits = String(phoneNumber).replace(/[^\d]/g, '');
  if (!digits) {
    return null;
  }
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function validateEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePhone(phone = '') {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 10 && digits.length <= 15;
}
