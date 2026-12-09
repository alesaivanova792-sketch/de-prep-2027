document.addEventListener('DOMContentLoaded', () => {
  const PRICE = { 45: 1100, 60: 1400, 90: 1900 };
  const totalEl = document.getElementById('total');
  
  if (!totalEl) return;

  let currentDur = 60;   // По умолчанию 60 минут
  let currentCount = 12; // По умолчанию 12 занятий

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
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('reviews-slider');
  if (!slider) return;

  const track = slider.querySelector('.slider__track');
  const slides = track.querySelectorAll('.review-card');
  const slidesCount = slides.length;
  
  let currentIndex = 0;
  let autoPlayTimer = null;

  function goToSlide(index) {
    if (index < 0) {
      currentIndex = slidesCount - 1;
    } else if (index >= slidesCount) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  // Автопрокрутка
  function startTimer() {
    autoPlayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4000);
  }

  function stopTimer() {
    clearInterval(autoPlayTimer);
  }

  slider.addEventListener('mouseenter', stopTimer);
  slider.addEventListener('mouseleave', startTimer);

  startTimer();
});