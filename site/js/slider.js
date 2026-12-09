document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('reviews-slider');
  if (!slider) return;

  const track = slider.querySelector('.slider__track');
  const slides = track.querySelectorAll('.review-card');
  const dotsContainer = document.querySelector('.slider__dots');
  
  const slidesCount = slides.length;
  let currentIndex = 0;
  let autoPlayTimer = null;

  // Создаем точки
  for (let i = 0; i < slidesCount; i++) {
    const dot = document.createElement('button');
    dot.classList.add('slider__dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Отзыв ${i + 1}`);
    
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetTimer();
    });
    dotsContainer.appendChild(dot);
  }

  const dots = dotsContainer.querySelectorAll('.slider__dot');

  // Переключение
  function goToSlide(index) {
    if (index < 0) {
      currentIndex = slidesCount - 1;
    } else if (index >= slidesCount) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    
    // Плавный сдвиг
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Подсветка точек
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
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

  function resetTimer() {
    stopTimer();
    startTimer();
  }

  // Остановка при наведении
  slider.addEventListener('mouseenter', stopTimer);
  slider.addEventListener('mouseleave', startTimer);

  // Запуск
  goToSlide(0);
  startTimer();
});