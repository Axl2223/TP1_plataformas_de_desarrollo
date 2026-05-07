const loginForm = document.querySelector('#loginForm');

let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = document.querySelector('#loginNombre').value;

  const password = document.querySelector('#loginPassword').value;

  const usuarioEncontrado = usuarios.find(
    (usuario) => usuario.nombre === nombre && usuario.password === password,
  );

  if (!usuarioEncontrado) {
    alert('Usuario o contraseña incorrectos');

    return;
  }

  localStorage.setItem('usuarioActivo', JSON.stringify(usuarioEncontrado));

  window.location.href = 'index.html';
});
