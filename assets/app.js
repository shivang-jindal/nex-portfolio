// Portfolio interactions: category filtering with accessible pressed state.
const chips = [...document.querySelectorAll('.chip')];
const cards = [...document.querySelectorAll('.card')];

function applyFilter(filter) {
  chips.forEach((chip) => {
    const active = chip.dataset.filter === filter;
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', String(active));
  });
  cards.forEach((card) => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}

chips.forEach((chip) => chip.addEventListener('click', () => applyFilter(chip.dataset.filter)));
