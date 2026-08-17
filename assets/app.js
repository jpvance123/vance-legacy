(function () {
  const menuBtn = document.querySelector('[data-menu-btn]');
  const nav = document.querySelector('[data-nav]');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
  }

  const checklist = document.querySelector('[data-checklist]');
  if (checklist) {
    const key = 'family-relocation-checklist-v1';
    let state = {};
    try { state = JSON.parse(localStorage.getItem(key) || '{}'); } catch (_) { state = {}; }
    const items = [...checklist.querySelectorAll('input[type="checkbox"]')];
    const progressBar = document.querySelector('[data-progress-bar]');
    const progressLabel = document.querySelector('[data-progress-label]');

    function render() {
      let done = 0;
      items.forEach((input) => {
        input.checked = Boolean(state[input.id]);
        input.closest('.check-item')?.classList.toggle('done', input.checked);
        if (input.checked) done += 1;
      });
      const pct = items.length ? Math.round((done / items.length) * 100) : 0;
      if (progressBar) progressBar.style.width = pct + '%';
      if (progressLabel) progressLabel.textContent = `${done}/${items.length} done`;
    }

    items.forEach((input) => input.addEventListener('change', () => {
      state[input.id] = input.checked;
      localStorage.setItem(key, JSON.stringify(state));
      render();
    }));
    render();
  }

  const dpButtons = [...document.querySelectorAll('[data-dp]')];
  const financingCards = [...document.querySelectorAll('[data-financing-card]')];
  if (dpButtons.length && financingCards.length) {
    function selectDp(dp) {
      dpButtons.forEach((b) => b.classList.toggle('active', b.dataset.dp === dp));
      financingCards.forEach((card) => {
        card.hidden = card.dataset.dp !== dp;
      });
    }
    dpButtons.forEach((btn) => btn.addEventListener('click', () => selectDp(btn.dataset.dp)));
    selectDp('5');
  }

  document.querySelectorAll('[data-print]').forEach((btn) => btn.addEventListener('click', () => window.print()));
})();
