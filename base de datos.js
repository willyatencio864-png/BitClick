

const API_BASE = 'api';   // ajusta si tu carpeta api está en otra ruta

// ── Slider Sign In / Sign Up ────────────────────────────────────────────────
const container = document.getElementById('container');
document.getElementById('signUp').addEventListener('click', () =>
  container.classList.add('right-panel-active')
);
document.getElementById('signIn').addEventListener('click', () =>
  container.classList.remove('right-panel-active')
);

// ── Helpers ──────────────────────────────────────────────────────────────────
function mostrarMensaje(formulario, texto, esError = true) {
  let msg = formulario.querySelector('.api-msg');
  if (!msg) {
    msg = document.createElement('p');
    msg.className = 'api-msg';
    formulario.appendChild(msg);
  }
  msg.textContent = texto;
  msg.style.color = esError ? '#e74c3c' : '#2ecc71';
}

// ── REGISTRO ─────────────────────────────────────────────────────────────────
const formRegistro = document.querySelector('.sign-up-container form');

formRegistro.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    nombre:           formRegistro.querySelector('#nombre').value.trim(),
    tipo_documento:   formRegistro.querySelector('select').value,
    numero_documento: formRegistro.querySelectorAll('input[type="text"]')[1].value.trim(),
    email:            formRegistro.querySelector('input[type="email"]').value.trim(),
    prefijo_telefono: formRegistro.querySelector('select.prefix').value,
    telefono:         formRegistro.querySelector('.phone-group input').value.trim(),
    password:         formRegistro.querySelector('#password').value,
  };

  const btn = formRegistro.querySelector('button');
  btn.disabled = true;
  btn.textContent = 'Registrando…';

  try {
    const res  = await fetch(`${API_BASE}/register.php`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });
    const data = await res.json();

    if (res.ok) {
      mostrarMensaje(formRegistro, '✅ ' + data.mensaje, false);
      formRegistro.reset();
      // Cambiar al panel de login después de 1.5 s
      setTimeout(() => container.classList.remove('right-panel-active'), 1500);
    } else {
      const texto = data.errores
        ? data.errores.join(' | ')
        : data.error ?? 'Error desconocido.';
      mostrarMensaje(formRegistro, '❌ ' + texto);
    }
  } catch {
    mostrarMensaje(formRegistro, '❌ No se pudo conectar con el servidor.');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Crear Cuenta';
  }
});

// ── LOGIN ─────────────────────────────────────────────────────────────────────
const formLogin = document.querySelector('.sign-in-container form');

formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    email:    formLogin.querySelector('input[type="email"]').value.trim(),
    password: formLogin.querySelector('input[type="password"]').value,
  };

  const btn = formLogin.querySelector('button');
  btn.disabled = true;
  btn.textContent = 'Verificando…';

  try {
    const res  = await fetch(`${API_BASE}/login.php`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });
    const data = await res.json();

    if (res.ok) {
      // Guardar token y nombre en localStorage para persistencia entre páginas
      localStorage.setItem('token', data.token);
      localStorage.setItem('nombre', data.nombre);

      mostrarMensaje(formLogin, `✅ Bienvenido, ${data.nombre}`, false);

      // Redirigir al dashboard (ajusta la URL)
      setTimeout(() => { window.location.href = 'dashboard.php'; }, 1200);
    } else {
      mostrarMensaje(formLogin, '❌ ' + (data.error ?? 'Error al iniciar sesión.'));
    }
  } catch {
    mostrarMensaje(formLogin, '❌ No se pudo conectar con el servidor.');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Ingresar';
  }
});