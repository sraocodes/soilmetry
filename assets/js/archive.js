// Filters the archive as the reader types. Without JavaScript the full list still shows.
(() => {
  const box = document.querySelector('.find'), input = box.querySelector('input'), status = box.querySelector('span');
  const items = [...document.querySelectorAll('.month li')], months = [...document.querySelectorAll('.month')];
  box.hidden = false;
  input.addEventListener('input', () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    for (const li of items) { li.hidden = !words.every(w => li.dataset.words.includes(w)); n += !li.hidden; }
    for (const m of months) m.hidden = !m.querySelector('li:not([hidden])');
    status.textContent = words.length ? (n === 1 ? '1 story' : n + ' stories') : '';
  });
})();
