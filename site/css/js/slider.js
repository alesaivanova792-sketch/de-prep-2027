const track = document.querySelector('.slider__track');
const slides = Array.from(track.children);
const prevBtn = document.querySelector('.slider__btn--prev');
const nextBtn = document.querySelector('.slider__btn--next');
const dotsContainer = document.querySelector('.slider__dots');

let index = 0;
let timerId = null;
const intervalMs = 4000;

function updateDots() {
  dotsContainer.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('slider__dot');
    if (i === index) dot.classList.add('active');
    dot.setAttribute('aria-label', `Перейти к отзыву ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });
}

function goTo(i) {
  index = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  updateDots();
}

function next() { goTo(index + 1); }
function prev() { goTo(index - 1); }


function startAuto() {
  stopAuto();
  timerId = setInterval(next, intervalMs);
}
function stopAuto() {
  clearInterval(timerId);
  timerId = null;
}

track.addEventListener('mouseenter', stopAuto);
track.addEventListener('mouseleave', startAuto);
prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);


updateDots();
startAuto();
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('slider-track');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    const dotsContainer = document.getElementById('slider-dots');
    const sliderContainer = document.getElementById('reviews-slider');
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoPlayInterval = null;
    const DELAY = 4000; // 4 секунды

    // 1. Генерация точек (динамически, чтобы не хардкодить в HTML)
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Перейти к отзыву ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    // 2. Функция обновления слайдера
    function updateSlider() {
        // Двигаем дорожку
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Обновляем активную точку
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    // 3. Переход на конкретный слайд
    function goToSlide(index) {
        currentIndex = index;
        // Зацикливание (если ушли за границы)
        if (currentIndex >= totalSlides) currentIndex = 0;
        if (currentIndex < 0) currentIndex = totalSlides - 1;
        updateSlider();
    }

    // 4. Следующий слайд
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    // 5. Предыдущий слайд
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    // 6. Единый таймер автопрокрутки
    function startAutoPlay() {
        if (autoPlayInterval) clearInterval(autoPlayInterval); // Защита от дублей
        autoPlayInterval = setInterval(nextSlide, DELAY);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }

    // 7. Слушатели событий
    nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoPlay(); // Сбрасываем таймер при ручном клике
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoPlay(); // Сбрасываем таймер при ручном клике
    });

    // Пауза при наведении (Требование)
    sliderContainer.addEventListener('mouseenter', stopAutoPlay);
    sliderContainer.addEventListener('mouseleave', startAutoPlay);

    // Запуск автопрокрутки при загрузке
    startAutoPlay();
});