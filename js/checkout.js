function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

document.addEventListener('DOMContentLoaded', () => {
  const summary = document.getElementById('order-summary');
  const cart = getCart();

  if (cart.length === 0) {
    summary.innerHTML = '<p class="checkout-summary__empty">Your cart is empty.</p>';
  } else {
    summary.innerHTML =
      '<h3 class="checkout-summary__title">Order Summary</h3>' +
      cart.map(item =>
        '<div class="checkout-summary__row">' +
          '<span>' + esc(item.name) + ' (' + esc(item.size) + ') &times; ' + item.quantity + '</span>' +
          '<span>$' + (item.price * item.quantity).toLocaleString() + '</span>' +
        '</div>'
      ).join('') +
      '<div class="checkout-summary__total"><strong>Total</strong><strong class="checkout-summary__total-amount">$' + getCartTotal().toLocaleString() + '</strong></div>';
  }

  document.getElementById('checkout-form').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    const fields = ['name', 'email', 'address', 'city', 'postal'];
    const allFilled = fields.every(f => form[f].value.trim() !== '');
    if (!allFilled || cart.length === 0) { form.reportValidity(); return; }

    const order = {
      orderNumber: Math.floor(100000 + Math.random() * 900000),
      items: cart,
      total: getCartTotal(),
      customer: {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        address: form.address.value.trim(),
        city: form.city.value.trim(),
        postal: form.postal.value.trim()
      },
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    localStorage.setItem('dp_last_order', JSON.stringify(order));
    localStorage.removeItem('dp_cart');
    window.location.href = 'confirmation.html';
  });
});
