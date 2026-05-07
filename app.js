const doctorNombre = document.querySelector('#doctorNombre');

const cerrarSesion = document.querySelector('#cerrarSesion');

const formTurno = document.querySelector('#formTurno');

const listaTurnos = document.querySelector('#listaTurnos');

const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo'));

if (!usuarioActivo) {
  window.location.href = 'login.html';
}

doctorNombre.textContent = usuarioActivo.nombre;

let turnos = JSON.parse(localStorage.getItem('turnos')) || [];

mostrarTurnos();

formTurno.addEventListener('submit', (e) => {
  e.preventDefault();

  const paciente = document.querySelector('#paciente').value;

  const medico = document.querySelector('#medico').value;

  const fecha = document.querySelector('#fecha').value;

  const nuevoTurno = {
    id: Date.now(),
    paciente,
    medico,
    fecha,
    doctor: usuarioActivo.nombre,
  };

  turnos.push(nuevoTurno);

  guardarTurnos();

  mostrarTurnos();

  formTurno.reset();
});

function mostrarTurnos() {
  listaTurnos.innerHTML = '';

  if (turnos.length === 0) {
    listaTurnos.innerHTML = `
      <div class="bg-white p-6 rounded-2xl shadow text-center">
        <p class="text-gray-500 text-lg">
          No hay turnos cargados
        </p>
      </div>
    `;

    return;
  }

  turnos.forEach((turno) => {
    const card = document.createElement('div');

    card.className =
      'bg-white p-5 rounded-2xl shadow flex justify-between items-center';

    card.innerHTML = `
      <div>

        <h2 class="text-2xl font-bold text-[#842692]">
          ${turno.paciente}
        </h2>

        <p class="mt-2">
          <strong>Especialidad:</strong> ${turno.medico}
        </p>

        <p>
          <strong>Fecha:</strong> ${turno.fecha}
        </p>

        <p>
          <strong>Doctor:</strong> ${turno.doctor}
        </p>

      </div>

      <button
        class="bg-red-500 hover:bg-red-700 text-white px-5 py-3 rounded-xl transition"
      >
        Eliminar
      </button>
    `;

    const botonEliminar = card.querySelector('button');

    botonEliminar.addEventListener('click', () => {
      eliminarTurno(turno.id);
    });

    listaTurnos.appendChild(card);
  });
}

function eliminarTurno(id) {
  turnos = turnos.filter((turno) => turno.id !== id);

  guardarTurnos();

  mostrarTurnos();
}

function guardarTurnos() {
  localStorage.setItem('turnos', JSON.stringify(turnos));
}

cerrarSesion.addEventListener('click', () => {
  localStorage.removeItem('usuarioActivo');

  window.location.href = 'login.html';
});
