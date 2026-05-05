'use strict';

const form        = document.getElementById('registerForm');
const formWrap    = document.getElementById('formWrap');
const successMsg  = document.getElementById('successMsg');



/**
 * @param {HTMLElement} input
 * @param {string} msg  
 */
function setError(input, msg) {
  const errorEl = document.getElementById(input.id + 'Error');
  if (msg) {
    input.classList.add('field__input--error');
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = msg;
  } else {
    input.classList.remove('field__input--error');
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }
}


function validateField(input) {
  const id    = input.id;
  const value = input.value.trim();

  switch (id) {
    case 'nombre':
      if (!value) { setError(input, 'El nombre es obligatorio.'); return false; }
      if (value.length < 3) { setError(input, 'Mínimo 3 caracteres.'); return false; }
      break;

    case 'email':
      if (!value) { setError(input, 'El email es obligatorio.'); return false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setError(input, 'Ingresa un email válido (ej. usuario@correo.com).');
        return false;
      }
      break;

    case 'telefono':
      if (!value) { setError(input, 'El teléfono es obligatorio.'); return false; }
      if (!/^\d+$/.test(value)) { setError(input, 'Solo se permiten dígitos.'); return false; }
      if (value.length < 10) { setError(input, 'Mínimo 10 dígitos.'); return false; }
      break;

    case 'password':
      if (!value) { setError(input, 'La contraseña es obligatoria.'); return false; }
      if (value.length < 6) { setError(input, 'Mínimo 6 caracteres.'); return false; }
      break;
  }

  setError(input, '');
  return true;
}


form.querySelectorAll('.field__input').forEach(input => {
  input.addEventListener('blur', () => validateField(input));
  input.addEventListener('input', () => {
   
    if (input.classList.contains('field__input--error')) validateField(input);
  });
});


form.addEventListener('submit', (e) => {
  e.preventDefault();

  const fields  = form.querySelectorAll('.field__input');
  const allValid = [...fields].map(validateField).every(Boolean);

  if (!allValid) {
    
    form.querySelector('.field__input--error')?.focus();
    return;
  }

  
  const btn = form.querySelector('.form__submit');
  btn.disabled = true;
  btn.textContent = 'Enviando…';

  setTimeout(() => {
    formWrap.style.display  = 'none';
    successMsg.classList.add('is-visible');
  }, 900);
});
