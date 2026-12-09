(() => {
  const form = document.getElementById('calc-form');
  const courseEl = document.getElementById('course-select');
  const monthsEl = document.getElementById('months');
  const totalEl = document.getElementById('total-price');

  if (!form || !courseEl || !monthsEl || !totalEl) return;

  const fmt = new Intl.NumberFormat('ru-RU'); // Форматирование с пробелами

  function calculate() {
    const price = Number(courseEl.value) || 0;
    const months = Math.max(1, Math.min(12, Number(monthsEl.value) || 1));
    const total = price * months;
    totalEl.textContent = fmt.format(total);
  }

  // Отправка формы (кнопка)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculate();
  });

  // Живой пересчёт при изменении полей
  courseEl.addEventListener('input', calculate);
  monthsEl.addEventListener('input', calculate);

  calculate(); // Пересчёт при загрузке
})();