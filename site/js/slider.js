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
// 1. Получаем элементы страницы
const form   = document.getElementById('appForm');
const fio    = document.getElementById('fio');
const phone  = document.getElementById('phone');
const email  = document.getElementById('email');
const course = document.getElementById('course');

// Карта для вывода ошибок от сервера
const fields = { fio, phone, email, course };

// 2. Вспомогательные функции (рисуют ошибки и успех на странице)
function clearErrors() {
  Object.values(fields).forEach(el => el.classList.remove('is-invalid'));
  form.querySelectorAll('.error-msg').forEach(el => el.remove());
  const box = form.querySelector('.form-error');
  if (box) box.remove();
}

function setError(el, message) {
  if (!el) return;
  el.classList.add('is-invalid');
  const span = document.createElement('span');
  span.className = 'error-msg';
  span.textContent = message;
  el.insertAdjacentElement('afterend', span);
}

function showSuccess(message) {
  let box = form.querySelector('.form-success');
  if (!box) {
    box = document.createElement('div');
    box.className = 'form-success';
    form.prepend(box);
  }
  box.textContent = message;
  setTimeout(() => box.remove(), 5000); // Исчезнет через 5 сек
}

function showFormError(message) {
  let box = form.querySelector('.form-error');
  if (!box) {
    box = document.createElement('div');
    box.className = 'form-error';
    form.prepend(box);
  }
  box.textContent = message;
}

// 3. Клиентская валидация (до отправки)
function clientValidate() {
  clearErrors();
  let ok = true;

  if (!/^[А-Яа-яЁё\s]+$/.test(fio.value.trim())) {
    setError(fio, 'Только кириллица и пробелы'); ok = false;
  }
  if (!/^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/.test(phone.value)) {
    setError(phone, 'Формат +7(XXX)-XXX-XX-XX'); ok = false;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())) {
    setError(email, 'Некорректный e-mail'); ok = false;
  }
  if (!course.value || +course.value <= 0) {
    setError(course, 'Выберите курс'); ok = false;
  }
  return ok;
}

// 4. Отправка на сервер (fetch)
async function sendToServer() {
  try {
    // Отправляем POST-запрос на PHP-файл
    const res = await fetch('server/save.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fio:       fio.value.trim(),
        phone:     phone.value,
        email:     email.value.trim(),
        course_id: +course.value,
      }),
    });

    const data = await res.json().catch(() => ({}));

    // Если сервер ответил "ok"
    if (res.ok && data.ok) {
      showSuccess('Вы записаны! Менеджер свяжется с вами.');
      form.reset(); // Очищаем поля
      return;
    }

    // Если сервер вернул ошибки валидации (422)
    if (res.status === 422 && data.errors) {
      Object.entries(data.errors).forEach(([k, v]) => setError(fields[k], v));
      return;
    }

    showFormError(data.message || 'Не удалось сохранить заявку.');
  } catch (err) {
    // Если сервер вообще недоступен
    showFormError('Сервер недоступен. Попробуйте ещё раз.');
  }
}

// 5. Перехватываем отправку формы
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // Отменяем стандартную перезагрузку страницы
  if (!clientValidate()) return;   // Сначала проверяем сами
  await sendToServer();            // Потом отправляем на сервер
});