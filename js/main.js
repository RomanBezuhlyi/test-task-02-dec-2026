const ctaBtn = document.getElementById('ctaBtn');

const formSection = document.getElementById('formSection');
const deliverySection = document.getElementById('deliverySection');
const confirmSection = document.getElementById('confirmSection');

const userForm = document.getElementById('userForm');
const deliveryForm = document.getElementById('deliveryForm');
const confirmForm = document.getElementById('confirmForm');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const termsInput = document.getElementById('terms');

const NAME_ERROR = "Ім'я має містити хоча б 2 символи";
const EMAIL_ERROR = "Введіть коректний email";
const PHONE_ERROR = "El valor introducido tiene un formato incorrecto";

const months = [
  'січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
  'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'
];

let userData = {};

ctaBtn.addEventListener('click', () => {
  formSection.scrollIntoView({ behavior: 'smooth' });
});

function isEmailValid(value) {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);
}

function isPhoneValid(value) {
  const clean = value.replace(/[\s\-()]/g, '');
  return /^\+?\d{10,13}$/.test(clean);
}

function checkField(input) {
  const value = input.value.trim();
  input.setCustomValidity('');

  if (input === nameInput && value && value.length < 2) {
    input.setCustomValidity(NAME_ERROR);
  }

  if (input === emailInput && value && !isEmailValid(value)) {
    input.setCustomValidity(EMAIL_ERROR);
  }

  if (input === phoneInput && value && !isPhoneValid(value)) {
    input.setCustomValidity(PHONE_ERROR);
  }

  const valid = input.checkValidity();
  if (input.type !== 'checkbox') {
    input.classList.toggle('error', !valid);
  }
  return valid;
}

[nameInput, emailInput, phoneInput].forEach((input) => {
  input.addEventListener('input', () => {
    input.setCustomValidity('');
    input.classList.remove('error');
  });

  input.addEventListener('blur', () => {
    if (input.value.trim()) checkField(input);
  });
});

userForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fields = [nameInput, emailInput, phoneInput, termsInput];

  for (const field of fields) {
    if (!checkField(field)) {
      field.reportValidity();
      field.focus();
      return;
    }
  }

  userData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim()
  };

  formSection.classList.add('hidden');
  deliverySection.classList.remove('hidden');
  deliverySection.scrollIntoView({ behavior: 'smooth' });
});

const deliveryItems = document.querySelectorAll('.delivery');

deliveryItems.forEach((item) => {
  const radio = item.querySelector('input');

  radio.addEventListener('change', () => {
    deliveryItems.forEach((el) => el.classList.remove('active'));
    item.classList.add('active');
  });
});

deliveryForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const checked = deliveryForm.querySelector('input[name="delivery"]:checked');
  if (!checked) return;

  const item = checked.closest('.delivery');

  const delivery = {
    value: checked.value,
    name: item.querySelector('.delivery__name').textContent,
    img: item.querySelector('.delivery__img').getAttribute('src'),
    days: item.querySelector('.delivery__days').textContent
  };

  fillConfirm(delivery);

  deliverySection.classList.add('hidden');
  confirmSection.classList.remove('hidden');
  confirmSection.scrollIntoView({ behavior: 'smooth' });
});

function getToday() {
  const date = new Date();
  return date.getDate() + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
}

function fillConfirm(delivery) {
  document.getElementById('todayDate').textContent = getToday();

  document.getElementById('confirmName').textContent = userData.name;
  document.getElementById('confirmEmail').textContent = userData.email;
  document.getElementById('confirmPhone').textContent = userData.phone;

  document.getElementById('confirmDeliveryName').textContent = delivery.name;
  document.getElementById('confirmDeliveryDays').textContent = delivery.days;

  const img = document.getElementById('confirmDeliveryImg');
  img.src = delivery.img;
  img.alt = delivery.name;
  
  document.getElementById('hiddenName').value = userData.name;
  document.getElementById('hiddenEmail').value = userData.email;
  document.getElementById('hiddenPhone').value = userData.phone;
  document.getElementById('hiddenDelivery').value = delivery.value;
}

confirmForm.addEventListener('submit', () => {
  console.log('send', userData);
});
