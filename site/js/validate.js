// Регулярные выражения
const RE_FIO = /^[А-Яа-яЁё\s]+$/;
const RE_PHONE = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Элементы формы
const form = document.getElementById('signup');
const fioInput = document.getElementById('fio');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const courseInput = document.getElementById('course');
const consentInput = document.getElementById('consent');

// Карта элементов для обработки ошибок от сервера (ключ = имя поля)
const fieldsMap = {
    'fio': 'field-fio',
    'phone': 'field-phone',
    'email': 'field-email',
    'course': 'field-course'
};

// Блоки общих сообщений
const successBox = document.getElementById('formSuccess');
const errorBox = document.getElementById('formError');

// Маска телефона
phoneInput.addEventListener('input', () => {
    let digits = phoneInput.value.replace(/\D/g, '');
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    if (digits.length > 0 && digits[0] !== '7') digits = '7' + digits;
    digits = digits.substring(0, 11);

    let formatted = '';
    if (digits.length > 0) {
        formatted = '+' + digits[0]; 
        if (digits.length > 1) formatted += '(' + digits.substring(1, 4); 
        if (digits.length > 4) formatted += ')-' + digits.substring(4, 7); 
        if (digits.length > 7) formatted += '-' + digits.substring(7, 9); 
        if (digits.length > 9) formatted += '-' + digits.substring(9, 11); 
    }
    phoneInput.value = formatted;
});

// Функции UI для ошибок
function setError(input, message) {
    const field = input.closest('.field');
    const errorP = field.querySelector('.field_error');
    if (message) {
        field.classList.add('invalid');
        errorP.textContent = message;
    } else {
        field.classList.remove('invalid');
        errorP.textContent = '';
    }
}

function clearAllErrors() {
    document.querySelectorAll('.field').forEach(f => f.classList.remove('invalid'));
    document.querySelectorAll('.field_error').forEach(e => e.textContent = '');
    errorBox.style.display = 'none';
    successBox.style.display = 'none';
}

// Клиентская валидация
function validateField(input) {
    const val = input.value.trim();
    
    if (input.type === 'checkbox' && !input.checked) {
        setError(input, 'Необходимо согласие на обработку данных');
        return false;
    }
    if (!val && input.type !== 'checkbox') {
        setError(input, 'Это поле обязательно');
        return false;
    }
    if (input.id === 'fio' && !RE_FIO.test(val)) {
        setError(input, 'Только кириллица и пробелы');
        return false;
    }
    if (input.id === 'phone' && !RE_PHONE.test(val)) {
        setError(input, 'Формат: +7(XXX)-XXX-XX-XX');
        return false;
    }
    if (input.id === 'email' && !RE_EMAIL.test(val)) {
        setError(input, 'Введите корректный email');
        return false;
    }
    setError(input, '');
    return true;
}

// ОТПРАВКА НА СЕРВЕР (по ТЗ)
async function sendToServer() {
    try {
        const res = await fetch('server/save.php', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                fio: fioInput.value.trim(),
                phone: phoneInput.value,
                email: emailInput.value.trim(),
                course_id: +courseInput.value
            })
        });
        
        const data = await res.json();
        
        if (data.ok) {
            successBox.textContent = 'Вы записаны! Менеджер свяжется с вами.';
            successBox.style.display = 'block';
            form.reset(); 
            clearAllErrors();
        } else {
            // Сервер вернул 422 и объект ошибок
            Object.entries(data.errors).forEach(([key, message]) => {
                const fieldId = fieldsMap[key];
                if (fieldId) {
                    const input = document.getElementById(fieldId.replace('field-', ''));
                    setError(input, message);
                }
            });
        }
    } catch (err) {
        // Сервер недоступен или вернул не JSON
        errorBox.textContent = 'Сервер недоступен. Попробуйте ещё раз.';
        errorBox.style.display = 'block';
    }
}

// Событие отправки формы
form.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    clearAllErrors();

    const isFioValid = validateField(fioInput);
    const isPhoneValid = validateField(phoneInput);
    const isEmailValid = validateField(emailInput);
    const isCourseValid = validateField(courseInput);
    const isConsentValid = validateField(consentInput);

    if (isFioValid && isPhoneValid && isEmailValid && isCourseValid && isConsentValid) {
        await sendToServer(); // Вызываем отправку ТОЛЬКО если клиентская валидация прошла
    } else {
        const firstInvalid = form.querySelector('.field.invalid input, .field.invalid select');
        if (firstInvalid) firstInvalid.focus();
    }
});

// Валидация на лету при вводе
[fioInput, phoneInput, emailInput, courseInput, consentInput].forEach(input => {
    input.addEventListener('input', () => {
        if (input.closest('.field').classList.contains('invalid')) validateField(input);
    });
    if(input.type === 'checkbox' || input.tagName === 'SELECT') {
        input.addEventListener('change', () => {
            if (input.closest('.field').classList.contains('invalid')) validateField(input);
        });
    }
});