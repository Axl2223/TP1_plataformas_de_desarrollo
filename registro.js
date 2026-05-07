const registroForm = document.querySelector('#registroForm');

let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

registroForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = document.querySelector('#registroNombre').value;

  const password = document.querySelector('#registroPassword').value;

  const existeUsuario = usuarios.some((usuario) => usuario.nombre === nombre);

  if (existeUsuario) {
    alert('El médico ya existe');

    return;
  }

  const nuevoUsuario = {
    nombre,
    password,
  };

  usuarios.push(nuevoUsuario);

  localStorage.setItem('usuarios', JSON.stringify(usuarios));

  alert('Registro exitoso');

  window.location.href = 'login.html';
});
