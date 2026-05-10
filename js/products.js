document.addEventListener('DOMContentLoaded', () => {
  let currentCategory = 'all';
  let currentSort = 'name-asc';

  function getFiltered() {
    let list = [...window.PRODUCTS];
    if (currentCategory !== 'all') list = list.filter(p => p.category === currentCategory);
    const [field, dir] = currentSort.split('-');
    list.sort((a, b) => {
      const av = field === 'price' ? a.price : a.name.toLowerCase();
      const bv = field === 'price' ? b.price : b.name.toLowerCase();
      return dir === 'asc'
        ? (av > bv ? 1 : av < bv ? -1 : 0)
        : (av < bv ? 1 : av > bv ? -1 : 0);
    });
    return list;
  }

  function render() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = getFiltered().map(p =>
      '<a href="product.html?id=' + p.id + '" class="product-card">' +
        '<div class="product-card__image"><img src="' + p.image + '" alt="' + p.name + '" loading="lazy"></div>' +
        '<p class="product-card__name">' + p.name + '</p>' +
        '<p class="product-card__price">$' + p.price.toLocaleString() + '</p>' +
      '</a>'
    ).join('');
  }

  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('filter-tab--active'));
      tab.classList.add('filter-tab--active');
      currentCategory = tab.dataset.category;
      render();
    });
  });

  document.getElementById('sort-select').addEventListener('change', e => {
    currentSort = e.target.value;
    render();
  });

  render();
});
