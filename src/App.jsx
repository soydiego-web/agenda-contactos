import { useState } from 'react';
import ContactoCard from './ContactoCard.jsx';

// Algunos contactos de ejemplo para poder probar la búsqueda
// apenas se abre la aplicación.
const contactosDeEjemplo = [
  { id: 1, nombre: 'Juan Pérez', correo: 'juan@gmail.com', telefono: '0991234567' },
  { id: 2, nombre: 'José Torres', correo: 'jose@gmail.com', telefono: '0987654321' },
  { id: 3, nombre: 'María López', correo: 'maria@gmail.com', telefono: '0965432198' },
  { id: 4, nombre: 'Juliana Sánchez', correo: 'juliana@gmail.com', telefono: '0978123456' },
];

// Función que revisa si los datos del formulario son válidos.
// Si algo está mal, devuelve un mensaje de error.
// Si todo está bien, devuelve un texto vacío "".
function validarFormulario(nombre, correo, telefono) {
  if (nombre.trim() === '' || correo.trim() === '' || telefono.trim() === '') {
    return 'Todos los campos son obligatorios.';
  }

  const correoValido = /\S+@\S+\.\S+/.test(correo);
  if (correoValido === false) {
    return 'El correo electrónico no tiene un formato válido.';
  }

  const tieneLetras = /[a-zA-Z]/.test(telefono);
  if (tieneLetras === true) {
    return 'El teléfono no debe contener letras.';
  }

  return '';
}

function App() {
  // Lista de contactos que se muestra en pantalla
  const [contactos, setContactos] = useState(contactosDeEjemplo);

  // Un estado por cada campo del formulario
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');

  // Mensaje de error que se muestra arriba del formulario
  const [error, setError] = useState('');

  // Guarda el id del contacto que se está editando.
  // Si es null, quiere decir que estamos creando uno nuevo.
  const [idEditando, setIdEditando] = useState(null);

  // Texto escrito en la barra de búsqueda
  const [busqueda, setBusqueda] = useState('');

  // Vacía el formulario y sale del modo edición
  function limpiarFormulario() {
    setNombre('');
    setCorreo('');
    setTelefono('');
    setIdEditando(null);
    setError('');
  }

  // Se ejecuta cuando el usuario presiona "Guardar" o "Actualizar"
  function handleGuardar(evento) {
    evento.preventDefault();

    const mensajeError = validarFormulario(nombre, correo, telefono);

    if (mensajeError !== '') {
      setError(mensajeError);
      return;
    }

    if (idEditando === null) {
      // Estamos creando un contacto nuevo
      const nuevoContacto = {
        id: Date.now(),
        nombre: nombre,
        correo: correo,
        telefono: telefono,
      };

      setContactos([...contactos, nuevoContacto]);
    } else {
      // Estamos actualizando un contacto que ya existía
      const listaActualizada = contactos.map((contacto) => {
        if (contacto.id === idEditando) {
          return { id: contacto.id, nombre: nombre, correo: correo, telefono: telefono };
        } else {
          return contacto;
        }
      });

      setContactos(listaActualizada);
    }

    limpiarFormulario();
  }

  // Carga los datos de un contacto en el formulario para poder editarlo
  function handleEditar(contacto) {
    setNombre(contacto.nombre);
    setCorreo(contacto.correo);
    setTelefono(contacto.telefono);
    setIdEditando(contacto.id);
    setError('');
  }

  // Elimina un contacto, pidiendo confirmación antes
  function handleEliminar(id) {
    const usuarioConfirmo = window.confirm('¿Seguro que deseas eliminar este contacto?');

    if (usuarioConfirmo === true) {
      const listaSinEseContacto = contactos.filter((contacto) => contacto.id !== id);
      setContactos(listaSinEseContacto);

      // Si justo estábamos editando el contacto que se eliminó,
      // limpiamos el formulario para no dejarlo con datos viejos.
      if (idEditando === id) {
        limpiarFormulario();
      }
    }
  }

  // Filtramos los contactos según lo que el usuario escribió en la búsqueda.
  // Esto se vuelve a calcular cada vez que cambia "contactos" o "busqueda",
  // por eso la lista se actualiza sola mientras se escribe.
  const contactosFiltrados = contactos.filter((contacto) =>
    contacto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="contenedor">
      <h1>Agenda de Contactos</h1>

      {/* Barra de búsqueda en tiempo real */}
      <input
        type="text"
        className="input-busqueda"
        placeholder="Buscar contacto por nombre..."
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
      />

      {/* Formulario para registrar o editar un contacto */}
      <form className="formulario" onSubmit={handleGuardar}>
        <h2>{idEditando === null ? 'Nuevo contacto' : 'Editar contacto'}</h2>

        {error !== '' && <p className="mensaje-error">{error}</p>}

        <label>Nombre completo</label>
        <input
          type="text"
          value={nombre}
          onChange={(evento) => setNombre(evento.target.value)}
          placeholder="Ej: Ana Ramírez"
        />

        <label>Correo electrónico</label>
        <input
          type="text"
          value={correo}
          onChange={(evento) => setCorreo(evento.target.value)}
          placeholder="Ej: ana@gmail.com"
        />

        <label>Teléfono</label>
        <input
          type="text"
          value={telefono}
          onChange={(evento) => setTelefono(evento.target.value)}
          placeholder="Ej: 0999999999"
        />

        <div className="botones-formulario">
          <button type="submit">{idEditando === null ? 'Guardar' : 'Actualizar'}</button>

          {idEditando !== null && (
            <button type="button" onClick={limpiarFormulario}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Lista de contactos */}
      <h2>Contactos ({contactosFiltrados.length})</h2>

      {contactosFiltrados.length === 0 && <p>No se encontraron contactos.</p>}

      <div className="lista-contactos">
        {contactosFiltrados.map((contacto) => (
          <ContactoCard
            key={contacto.id}
            contacto={contacto}
            onEditar={handleEditar}
            onEliminar={handleEliminar}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
