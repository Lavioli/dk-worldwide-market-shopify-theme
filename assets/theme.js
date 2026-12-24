(() => {
  const root = window.Shopify?.routes?.root || '/';
  const toast = document.getElementById('toast');
  let timer;
  const say = (text) => {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { toast.hidden = true; }, 3000);
  };
  // Add to cart without leaving the page. Without JavaScript the form still works.
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches('form[data-add]')) return;
    event.preventDefault();
    const button = form.querySelector('[name=add]');
    button.disabled = true;
    try {
      const res = await fetch(root + 'cart/add.js', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!res.ok) throw new Error('add');
      const cart = await (await fetch(root + 'cart.js')).json();
      document.getElementById('cart-count').textContent = cart.item_count;
      say(toast.dataset.added);
    } catch (e) {
      say(toast.dataset.error);
    }
    button.disabled = false;
  });
  document.addEventListener('click', (event) => {
    const scroll = event.target.closest('[data-scroll]');
    if (scroll) {
      const shelf = document.getElementById(scroll.dataset.shelf);
      shelf.scrollBy({ left: Number(scroll.dataset.scroll) * shelf.clientWidth * 0.8, behavior: 'smooth' });
    }
    const step = event.target.closest('[data-step]');
    if (step) {
      const input = step.parentElement.querySelector('input');
      input.value = Math.max(0, Number(input.value) + Number(step.dataset.step));
      step.closest('form').querySelector('[name=update]').click();
    }
  });
  document.addEventListener('change', (event) => {
    if (event.target.matches('[data-image]')) document.getElementById('main-image').src = event.target.dataset.image;
    if (event.target.matches('select[name=sort_by]')) event.target.form.submit();
    if (event.target.matches('.qty input')) event.target.form.querySelector('[name=update]').click();
  });
})();
