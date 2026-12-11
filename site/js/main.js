document.addEventListener('DOMContentLoaded', () => {
  const PRICE = { 45: 1100, 60: 1400, 90: 1900 };
  const totalEl = document.getElementById('total');
  
  if (!totalEl) return;

  let currentDur = 60;   
  let currentCount = 12; 

  function calc() {
    const total = PRICE[currentDur] * currentCount;
    totalEl.textContent = new Intl.NumberFormat('ru-RU').format(total) + ' ₽';
  }

  // Кнопки времени
  const durBtns = document.querySelectorAll('[data-dur]');
  durBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      durBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDur = +btn.dataset.dur;
      calc();
    });
  });

  // Кнопки количества
  const countBtns = document.querySelectorAll('[data-count]');
  countBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      countBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCount = +btn.dataset.count;
      calc();
    });
  });

  calc(); // Запуск при загрузке
});