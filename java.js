
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
	container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
	container.classList.remove("right-panel-active");
});


const API_BASE = 'http://localhost/proyecto/api';

function mostrarMensaje(formulario, texto, esError = true) {
let msg = formulario.querySelector('.api-msg');
if (!msg) {
    msg = document.createElement('p');
    msg.className = 'api-msg';
    msg.style.marginTop = '10px';
    msg.style.fontWeight = 'bold';
    formulario.appendChild(msg);
}
msg.textContent = texto;
msg.style.color = esError ? '#e74c3c' : '#2ecc71';
}

// ── REGISTRO ──────────────────────────────────────────────
const formRegistro = document.querySelector('.sign-up-container form');

formRegistro.addEventListener('submit', async (e) => {
e.preventDefault();

const payload = {
    nombre:           formRegistro.querySelector('[name="nombre"]').value.trim(),
    tipo_documento:   formRegistro.querySelector('[name="tipo_documento"]').value,
    numero_documento: formRegistro.querySelector('[name="numero_documento"]').value.trim(),
    email:            formRegistro.querySelector('[name="email"]').value.trim(),
    prefijo_telefono: formRegistro.querySelector('[name="prefijo_telefono"]').value,
    telefono:         formRegistro.querySelector('[name="telefono"]').value.trim(),
    password:         formRegistro.querySelector('[name="password"]').value,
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
    setTimeout(() => container.classList.remove('right-panel-active'), 1500);
    } else {
    const texto = data.errores ? data.errores.join(' | ') : data.error ?? 'Error desconocido.';
    mostrarMensaje(formRegistro, '❌ ' + texto);
    }
} catch (error) {
    mostrarMensaje(formRegistro, ' No se pudo conectar con el servidor.');
} finally {
    btn.disabled = false;
    btn.textContent = 'Crear Cuenta';
}
});

// ── LOGIN ─────────────────────────────────────────────────
const formLogin = document.querySelector('.sign-in-container form');

formLogin.addEventListener('submit', async (e) => {
e.preventDefault();

const payload = {
    email:    formLogin.querySelector('[name="email"]').value.trim(),
    password: formLogin.querySelector('[name="password"]').value,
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
    localStorage.setItem('token', data.token);
    localStorage.setItem('nombre', data.nombre);
    mostrarMensaje(formLogin, `✅ Bienvenido, ${data.nombre}`, false);
    setTimeout(() => { window.location.href = 'index.html'; }, 1200);
    } else {
    mostrarMensaje(formLogin, '❌ ' + (data.error ?? 'Error al iniciar sesión.'));
    }
} catch (error) {
    mostrarMensaje(formLogin, '❌ No se pudo conectar con el servidor.');
} finally {
    btn.disabled = false;
    btn.textContent = 'Ingresar';
}
});