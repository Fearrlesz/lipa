(() => {
  const controls = document.querySelector('.lab-tabs');
  const buttons = [...controls.querySelectorAll('button')];
  const charts = buttons.map(b => document.getElementById(b.getAttribute('aria-controls')));
  function select(index) {
    buttons.forEach((button,i) => {
      button.setAttribute('aria-pressed', String(index === i));
      charts[i].hidden = index !== i;
    });
  }
  const sync = () => select(Math.max(0, charts.findIndex(c => '#'+c.id === location.hash)));
  sync();
  window.addEventListener('hashchange',sync);
  buttons.forEach((button,i) => button.addEventListener('click', () => {
    select(i);
    history.replaceState(null,'','#'+charts[i].id);
  }));
  controls.hidden = false;

  const sort = document.querySelector('.lab-sort');
  const body = document.querySelector('.lab-tasks tbody');
  const rows = [...body.rows];
  const number = cell => Number(cell.textContent.replace(',','.'));
  const gain = row => number(row.cells[3]) - number(row.cells[2]);
  let ranked = false;
  sort.addEventListener('click', () => {
    ranked = !ranked;
    body.append(...(ranked ? [...rows].sort((a,b) => gain(b)-gain(a)) : rows));
    sort.textContent = ranked ? 'Вернуть исходный порядок ↺' : 'Сначала наибольший прирост ↓';
  });
  sort.hidden = false;
})();
