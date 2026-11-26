// Клиентский поиск по search-index.json
const root = document.body.dataset.root;
const input = document.getElementById('q');
const results = document.getElementById('res');
let pages = [];

fetch(root + 'search-index.json')
  .then(r => r.json())
  .then(data => { pages = data; })
  .catch(() => {});

input.oninput = () => {
  const s = input.value.toLowerCase();
  if (s.length < 2) {
    results.innerHTML = '';
    return;
  }
  results.innerHTML = pages
    .filter(p => (p.t + ' ' + p.x).toLowerCase().includes(s))
    .slice(0, 8)
    .map(p => `<a href="${root + p.u}">${p.t}</a>`)
    .join('');
};
