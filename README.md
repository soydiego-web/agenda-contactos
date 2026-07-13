# Agenda de Contactos

Aplicación en React para administrar los contactos de los empleados de una empresa: registrar, listar, buscar en tiempo real, editar y eliminar, todo sin recargar la página.

---

## 1. Tecnologías utilizadas

- **React** – para construir la interfaz con componentes.
- **Vite** – para levantar el servidor de desarrollo.
- **CSS normal** (`App.css`) – sin frameworks de estilos.

No se usan librerías externas para el manejo de estado ni para íconos. Todo el estado se maneja con `useState`, que es el hook básico de React.

---

## 2. Estructura de carpetas

```
agenda-contactos/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # Punto de entrada: monta <App /> en el HTML
    ├── App.jsx           # Toda la lógica de la aplicación (estado, formulario, búsqueda)
    ├── App.css           # Estilos
    └── ContactoCard.jsx  # Componente para mostrar un solo contacto
```

Se usan solo **2 componentes**:

- `App.jsx`: tiene el estado de toda la aplicación (la lista de contactos, el formulario, la búsqueda) y decide qué hacer en cada acción (guardar, editar, eliminar).
- `ContactoCard.jsx`: solo recibe un contacto por props y lo muestra. Se usa una vez por cada contacto de la lista, para no repetir el mismo HTML muchas veces.

---

## 3. Instalación y ejecución

Se necesita tener [Node.js](https://nodejs.org/) instalado.

```bash
cd agenda-contactos
npm install
npm run dev
```

Luego abrir en el navegador la dirección que muestra la terminal (normalmente `http://localhost:5173`).

---

## 4. Cómo funciona el código

### El objeto contacto

Cada contacto es un objeto simple:

```js
{ id: 1, nombre: "Juan Pérez", correo: "juan@gmail.com", telefono: "0999999999" }
```

Todos los contactos se guardan en una lista (arreglo), usando `useState`:

```js
const [contactos, setContactos] = useState(contactosDeEjemplo);
```

### El formulario

En vez de un solo objeto para el formulario, se usa **un `useState` por cada campo**, porque es más fácil de leer:

```js
const [nombre, setNombre] = useState('');
const [correo, setCorreo] = useState('');
const [telefono, setTelefono] = useState('');
```

Cada input está conectado a su estado con `value` y `onChange`:

```jsx
<input
  value={nombre}
  onChange={(evento) => setNombre(evento.target.value)}
/>
```

### Validación

La función `validarFormulario` revisa los 3 campos y devuelve un mensaje de error (o un texto vacío si todo está bien). Se llama justo antes de guardar:

```js
const mensajeError = validarFormulario(nombre, correo, telefono);

if (mensajeError !== '') {
  setError(mensajeError);
  return; // no continúa, no guarda el contacto
}
```

Revisa 3 cosas:
1. Que ningún campo esté vacío.
2. Que el correo tenga formato de correo (`algo@algo.algo`).
3. Que el teléfono no tenga letras.

### Guardar o Actualizar

El mismo formulario sirve para crear y para editar. La diferencia la marca el estado `idEditando`:

- Si `idEditando` es `null`, se está creando un contacto nuevo → se agrega a la lista con `setContactos([...contactos, nuevoContacto])`.
- Si `idEditando` tiene un id, se está editando → se recorre la lista con `.map()` y se reemplazan solo los datos del contacto con ese id.

### Buscar en tiempo real

No hay botón de "Buscar". El input de búsqueda actualiza el estado `busqueda` en cada tecla, y la lista filtrada se calcula en cada render:

```js
const contactosFiltrados = contactos.filter((contacto) =>
  contacto.nombre.toLowerCase().includes(busqueda.toLowerCase())
);
```

Como React vuelve a renderizar el componente cada vez que cambia `busqueda`, la lista se actualiza sola mientras el usuario escribe.

### Editar un contacto

El botón "Editar" de una tarjeta llama a `handleEditar(contacto)`, que copia los datos de ese contacto a los campos del formulario y guarda su id en `idEditando`. Ahí el botón "Guardar" cambia de texto a "Actualizar".

### Eliminar un contacto

El botón "Eliminar" pide confirmación con `window.confirm(...)`, que es la forma más simple de confirmar una acción en el navegador (sin tener que crear una ventana o modal aparte). Si el usuario acepta, se saca el contacto de la lista con `.filter()`.

---

## 5. Contactos de ejemplo

La aplicación arranca con 4 contactos ya cargados (Juan Pérez, José Torres, María López, Juliana Sánchez), para poder probar la búsqueda de una vez. Por ejemplo, al escribir "ju" en el buscador deberían aparecer Juan Pérez y Juliana Sánchez.
