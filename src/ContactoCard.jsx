// Este componente solo se encarga de mostrar UN contacto.
// Lo usamos varias veces (una por cada contacto) para no repetir
// el mismo HTML una y otra vez dentro de App.jsx.
//
// Recibe 3 props:
// - contacto: el objeto con nombre, correo y telefono
// - onEditar: función que se ejecuta al presionar "Editar"
// - onEliminar: función que se ejecuta al presionar "Eliminar"

function ContactoCard(props) {
  const contacto = props.contacto;

  return (
    <div className="tarjeta-contacto">
      <h3>{contacto.nombre}</h3>
      <p>Correo: {contacto.correo}</p>
      <p>Teléfono: {contacto.telefono}</p>

      <div className="botones-tarjeta">
        <button onClick={() => props.onEditar(contacto)}>Editar</button>
        <button onClick={() => props.onEliminar(contacto.id)}>Eliminar</button>
      </div>
    </div>
  );
}

export default ContactoCard;
