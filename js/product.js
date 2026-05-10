document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(window.location.search).get('id');
  const product = window.PRODUCTS.find(p => p.id === id);
  const container = document.getElementById('product-detail');

  if (!product) {
    container.innerHTML = '<p class="product-not-found">Product not found. <a href="products.html">Browse all products</a></p>';
    return;
  }

  document.title = product.name + ' — Drummers Paradise';

  const autoSelect = product.sizes.length === 1;
  let selectedSize = autoSelect ? product.sizes[0] : null;

  container.innerHTML =
    '<div class="product-detail__image"><img src="' + product.image + '" alt="' + product.name + '"></div>' +
    '<div class="product-detail__info">' +
      '<p class="product-detail__category">' + product.category.charAt(0).toUpperCase() + product.category.slice(1) + '</p>' +
      '<h1 class="product-detail__name">' + product.name + '</h1>' +
      '<p class="product-detail__price">$' + product.price.toLocaleString() + '</p>' +
      '<p class="product-detail__desc">' + product.description + '</p>' +
      '<div class="product-detail__sizes">' +
        '<p class="product-detail__size-label">Size / Configuration</p>' +
        '<div class="size-options" id="size-options">' +
          product.sizes.map(s =>
            '<button type="button" class="size-btn' + (autoSelect ? ' size-btn--selected' : '') + '"' +
            (autoSelect ? ' disabled aria-pressed="true"' : ' aria-pressed="false"') +
            ' data-size="' + s + '">' + s + '</button>'
          ).join('') +
        '</div>' +
        '<p class="size-error" id="size-error"></p>' +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-add-cart" id="add-to-cart">Add to Cart</button>' +
    '</div>';

  if (!autoSelect) {
    document.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => {
          b.classList.remove('size-btn--selected');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('size-btn--selected');
        btn.setAttribute('aria-pressed', 'true');
        selectedSize = btn.dataset.size;
        document.getElementById('size-error').textContent = '';
      });
    });
  }

  document.getElementById('add-to-cart').addEventListener('click', () => {
    if (!selectedSize) {
      document.getElementById('size-error').textContent = 'Please select a size or configuration before adding to cart.';
      return;
    }
    addToCart(product, selectedSize);
    const btn = document.getElementById('add-to-cart');
    btn.textContent = 'Added!';
    setTimeout(() => { btn.textContent = 'Add to Cart'; }, 1500);
  });
});
