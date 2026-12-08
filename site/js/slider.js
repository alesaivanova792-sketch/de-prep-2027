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

// Автопрокрутка с паузой при наведении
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

// Инициализация
updateDots();
startAuto();