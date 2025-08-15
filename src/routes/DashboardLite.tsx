// Importaciones
import { useEffect, useState } from 'react'; // esta linea sirve para importar hooks de React y se relaciona con el manejo de estado y efectos.
import Layout from '../Layout/Layout'; // esta linea sirve para importar el layout principal y se relaciona con la estructura visual de la página.
import 'bootstrap/dist/css/bootstrap.min.css'; // esta linea sirve para importar los estilos de Bootstrap y se relaciona con el diseño visual.
import '../App.css'; // esta linea sirve para importar los estilos personalizados y se relaciona con la apariencia de la app.
import { useAuth } from '../auth/AuthProvider'; // esta linea sirve para importar el contexto de autenticación y se relaciona con el control de sesión.
import { useNavigate } from 'react-router-dom'; // esta linea sirve para importar la navegación de React Router y se relaciona con redirecciones.
import Modal from '../componentes/Modal'; // esta linea sirve para importar el componente Modal.

// Config
const RUTA_BACK = import.meta.env.VITE_RUTA_BACK as string; // esta linea sirve para leer la URL base del backend desde .env de Vite.

// Lista de preguntas
const preguntasTexto = [ // esta linea sirve para iniciar un array con las preguntas.
  "Crea actividades en la plataforma según el calendario académico", // Pregunta 1
  "Asegura la accesibilidad de recursos y actividades digitales", // Pregunta 2
  "Mantiene respaldo de los materiales para contingencias", // Pregunta 3
  "Verifica el funcionamiento de contenidos antes de socializarlos", // Pregunta 4
  "Prevé y comunica a tiempo posibles dificultades en la realización de las tareas", // Pregunta 5
  "Pide al líder información o insumos cuando nota que falta información para cumplir los objetivos", // Pregunta 6
  "Ajusta prioridades según directrices estratégicas y comunica el impacto", // Pregunta 7
  "Ejemplifica conceptos impartidos en clase con casos reales del sector laboral", // Pregunta 8
  "Gestiona y pone a disposición bibliografía académica reciente en repositorios institucionales.", // Pregunta 9
  "Desarrolla metodologías activas para reforzar conceptos complejos", // Pregunta 10
  "Integra herramientas digitales propias de la disciplina en las clases", // Pregunta 11
  "Cumple plazos establecidos sin necesidad de recordatorios", // Pregunta 12
  "Gestiona materiales y recursos de forma proactiva", // Pregunta 13
  "Toma decisiones pedagógicas basadas en evidencia empírica y criterios académicos", // Pregunta 14
  "Cambia su forma de enseñar si nota poca participación", // Pregunta 15
  "Implementa soluciones alternativas ante fallos técnicos", // Pregunta 16
  "Programa y desarrolla tutorías orientadas por objetivos claros y tiempos definidos", // Pregunta 17
  "Entrega retroalimentación detallada en un plazo oportuno tras cada entrega", // Pregunta 18
  "Ajusta materiales y actividades para atender necesidades específicas", // Pregunta 19
  "Resuelve dudas específicas al detectar brechas de aprendizaje" // Pregunta 20
]; // esta linea sirve para cerrar el arreglo de preguntas.

// Tipos/Interfaces
interface ServerResponse { // esta linea sirve para definir la estructura esperada de respuesta del servidor y se relaciona con la validación de datos.
  acceso: boolean; // Campo que indica si la operación fue exitosa.
  mensaje: string; // Campo que contiene un mensaje del servidor.
} // esta linea sirve para cerrar la interfaz ServerResponse.

type RespuestasState = { [key: string]: string }; // Esta línea sirve para definir el tipo del estado de respuestas y se relaciona con el control de inputs.

// Componente
export default function Dashboard() { // Esta línea sirve para declarar el componente principal y se relaciona con todo el flujo de evaluación.
  const {  setIsAuthenticated } = useAuth(); // Esta línea sirve para obtener la función de autenticación y se relaciona con el cierre de sesión.
  const navigate = useNavigate(); // Esta línea sirve para navegar entre páginas y se relaciona con la redirección tras logout.

  const [formEnviado, setFormEnviado] = useState(false); // Esta línea sirve para controlar si se envió el formulario y se relaciona con el renderizado condicional.
  const [cedulaLogin, setCedulaLogin] = useState(''); // Esta línea sirve para guardar la cédula del usuario y se relaciona con las consultas al backend.
  const [docenteSeleccionado, setDocenteSeleccionado] = useState(''); // Esta línea sirve para guardar el docente seleccionado y se relaciona con el select.
  const [nombreDocenteSeleccionado, setNombreDocenteSeleccionado] = useState(''); // Esta línea sirve para guardar el nombre del docente y se relaciona con el mensaje de éxito.
  const [observacionesGenerales, setObservacionesGenerales] = useState(''); // Esta línea sirve para guardar observaciones y se relaciona con el envío de datos.
  const [respuestas, setRespuestas] = useState<RespuestasState>({}); // Esta línea sirve para guardar las respuestas y se relaciona con el formulario.
  const [docentes, setDocentes] = useState<{ cedula_docente: string, nombre_docente: string }[]>([]); // Esta línea sirve para guardar la lista de docentes y se relaciona con el select.
  const [modalAbierto, setModalAbierto] = useState(false); // Esta línea sirve para controlar el estado del modal.

  // Esta línea sirve para ejecutar código al montar el componente y se relaciona con la carga de la cédula.
  useEffect(() => {
    const storedCedula = localStorage.getItem('cedula'); // Esta línea sirve para obtener la cédula del almacenamiento local.
    if (storedCedula) { // Esta línea sirve para validar si hay cédula almacenada.
      setCedulaLogin(storedCedula); // Esta línea sirve para establecer la cédula en el estado.
      // console.log('¿Está autenticado?', isAuthenticated); // Esta línea sirve para depurar el estado de autenticación (comentada).
    }
  }, []); // Esta línea sirve para indicar que solo se ejecuta una vez al montar.

  // Esta línea sirve para inicializar las respuestas del formulario cuando se selecciona un docente.
  useEffect(() => {
    if (!docenteSeleccionado) return; // Esta línea sirve para evitar la inicialización si no hay docente seleccionado.
    const init: RespuestasState = {}; // Esta línea sirve para crear un objeto vacío para las respuestas.
    preguntasTexto.forEach((_, i) => { init[`p${i + 1}`] = '1'; }); // Esta línea sirve para inicializar cada respuesta con el valor '1'.
    setRespuestas(init); // Esta línea sirve para actualizar el estado de las respuestas.
  }, [docenteSeleccionado]); // Esta línea sirve para ejecutar este efecto cada vez que cambia el docente seleccionado.

  // Esta línea sirve para ejecutar código cuando cambia la cédula y se relaciona con la carga de docentes.
  useEffect(() => {
    if (!cedulaLogin) return; // Esta línea sirve para evitar ejecución si no hay cédula.

    // console.log(`📤 Enviando cédula al backend: ${cedulaLogin}`); // Esta línea sirve para depurar y verificar la cédula enviada (comentada).

    fetch(`${RUTA_BACK}/DocentesEvaluados`, { // Esta línea sirve para solicitar la lista de docentes y se relaciona con el backend.
      method: 'POST', // Esta línea sirve para indicar que la petición es POST.
      headers: { 'Content-Type': 'application/json' }, // Esta línea sirve para definir el tipo de contenido enviado.
      body: JSON.stringify({ cedula: cedulaLogin }) // Esta línea sirve para enviar la cédula al backend.
    })
      .then(res => res.json()) // Esta línea sirve para convertir la respuesta a JSON.
      .then(data => { // Esta línea sirve para manejar los datos recibidos.
        // console.log('📥 Respuesta del backend:', data); // Esta línea sirve para depurar los datos (comentada).
        setDocentes(data); // Esta línea sirve para guardar la lista de docentes.
      })
      .catch(err => console.error('❌ Error al cargar docentes:', err)); // Esta línea sirve para manejar errores en la petición.
  }, [cedulaLogin]); // Esta línea sirve para ejecutar el efecto cuando cambia la cédula.

  const logout = () => { // Esta línea sirve para definir la función de logout y se relaciona con el botón de cerrar sesión.
    localStorage.removeItem('auth'); // Esta línea sirve para eliminar el token del localStorage.
    setIsAuthenticated(false); // Esta línea sirve para actualizar el estado global de autenticación.
    navigate('/'); // Esta línea sirve para redirigir al usuario a la página de inicio.
  }; // Esta línea sirve para cerrar la función logout.

  const handleChangeRespuesta = (e: React.ChangeEvent<HTMLSelectElement>) => { // Esta línea sirve para manejar el cambio en respuestas y se relaciona con los selects de preguntas.
    const { name, value } = e.target; // Esta línea sirve para extraer el nombre y valor del input.
    setRespuestas(prev => ({ ...prev, [name]: value })); // Esta línea sirve para actualizar el estado de respuestas.
  }; // Esta línea sirve para cerrar la función handleChangeRespuesta.

  const handleSubmit = async (e: React.FormEvent) => { // Esta línea sirve para manejar el envío del formulario y se relaciona con el backend.
    e.preventDefault(); // Esta línea sirve para prevenir el comportamiento por defecto del formulario.

    const data = preguntasTexto.map((pregunta, index) => ({ // Esta línea sirve para construir el array de respuestas.
      pregunta, // Esta línea sirve para incluir el texto de la pregunta.
      respuesta: respuestas[`p${index + 1}`] // Esta línea sirve para incluir la respuesta seleccionada.
    })); // Esta línea sirve para cerrar el mapeo.

    const payload = { // Esta línea sirve para crear el objeto que se enviará al backend.
      evaluador: cedulaLogin, // Esta línea sirve para enviar la cédula del evaluador.
      evaluado: docenteSeleccionado, // Esta línea sirve para enviar la cédula del docente.
      respuestas: data, // Esta línea sirve para enviar las respuestas.
      observaciones: observacionesGenerales // Esta línea sirve para enviar las observaciones.
    }; // Esta línea sirve para cerrar el payload.

    // console.log("📤 Enviando al backend:", payload); // Esta línea sirve para depurar el payload enviado (comentada).

    try { // Esta línea sirve para manejar el envío asíncrono.
      const res = await fetch(`${RUTA_BACK}/recibeEncuestasLiteAdocente`, { // Esta línea sirve para enviar datos al backend.
        method: 'POST', // Esta línea sirve para indicar que es una petición POST.
        headers: { 'Content-Type': 'application/json' }, // Esta línea sirve para definir el formato de los datos.
        body: JSON.stringify(payload) // Esta línea sirve para convertir el payload a JSON.
      }); // Esta línea sirve para cerrar el fetch.

      const result: ServerResponse = await res.json(); // Esta línea sirve para obtener la respuesta como JSON.
      if (result.acceso) { // Esta línea sirve para validar si la operación fue exitosa.
        const docente = docentes.find(d => d.cedula_docente === docenteSeleccionado); // Esta línea sirve para buscar el docente evaluado.
        if (docente) { setNombreDocenteSeleccionado(docente.nombre_docente); } // Esta línea sirve para guardar el nombre del docente evaluado.
        setDocentes(prev => prev.filter(d => d.cedula_docente !== docenteSeleccionado)); // Esta línea sirve para eliminar al docente evaluado de la lista.
        setDocenteSeleccionado(''); // Esta línea sirve para limpiar la selección.
        setRespuestas({}); // Esta línea sirve para limpiar las respuestas.
        setObservacionesGenerales(''); // Esta línea sirve para limpiar las observaciones.
        setFormEnviado(true); // Esta línea sirve para mostrar el mensaje de éxito.
      } else {
        alert('Error al enviar encuesta'); // Esta línea sirve para avisar que hubo un error.
      }
    } catch (err) {
      console.error('❌ Error al enviar encuesta:', err); // Esta línea sirve para mostrar errores de red o backend.
      alert('Error al enviar encuesta'); // Esta línea sirve para notificar al usuario del error.
    }
  }; // Esta línea sirve para cerrar la función handleSubmit.

  const formularioCompleto = () => { // Esta línea sirve para validar que todas las preguntas estén respondidas.
    return (
      !!docenteSeleccionado && // Esta línea sirve para confirmar que se seleccionó un docente.
      preguntasTexto.every((_, index) => !!respuestas[`p${index + 1}`]) // Esta línea sirve para confirmar que todas las respuestas están llenas.
    ); // Esta línea sirve para devolver el resultado de la validación.
  }; // Esta línea sirve para cerrar la función formularioCompleto.

  return ( // Esta línea sirve para iniciar el retorno del JSX del componente.
    <Layout> {/* Esta línea sirve para envolver todo el contenido con el layout general */}
      {/* Esto es el botón y el modal para evaluar al coordinador */}
      <button
        className="btn btn-info mb-3" // Esta línea sirve para aplicar estilos al botón.
        onClick={() => setModalAbierto(true)} // Esta línea sirve para abrir el modal.
      >
        Evalua a tu coordinador aqui
      </button>
      <Modal abierto={modalAbierto} cerrar={() => setModalAbierto(false)} /> {/* Esta línea sirve para renderizar el modal. */}

      {/* Aquí comienza la sección principal de evaluación para el LITE */}
      <div className="container py-5"> {/* Esta línea sirve para crear un contenedor con padding vertical. */}
        <div className="row justify-content-center"> {/* Esta línea sirve para centrar el contenido en la fila. */}
          <div className="col-12 col-lg-8"> {/* Esta línea sirve para definir el ancho responsivo de la columna. */}
            <div className="card shadow-sm border-0"> {/* Esta línea sirve para crear una tarjeta con sombra ligera y sin borde. */}
              <div className="card-body text-center"> {/* Esta línea sirve para centrar el contenido de la tarjeta. */}
                <h1 className="mb-4 text-success">📊 Evaluación de desempeño</h1> {/* Encabezado principal, renombrado para mayor claridad */}
                <p className="fs-5 mb-1">Tu sesión está activa con la cédula:</p> {/* Esta línea sirve para indicar el texto previo a la cédula. */}
                <p className="fw-bold fs-4 text-success">{cedulaLogin || 'No disponible'}</p> {/* Esta línea sirve para mostrar la cédula actual o un texto alterno. */}
                
                <p className="fs-5 mt-4">Por favor, selecciona un docente para evaluar:</p> {/* Esta línea sirve para introducir el select de docentes. */}
                <select
                  className="form-select mb-3" // Esta línea sirve para aplicar estilos de Bootstrap al select.
                  value={docenteSeleccionado} // Esta línea sirve para enlazar el valor seleccionado.
                  onChange={(e) => { // Esta línea sirve para manejar el cambio del select.
                    const cedula = e.target.value; // Esta línea sirve para capturar la cédula seleccionada.
                    setDocenteSeleccionado(cedula); // Esta línea sirve para actualizar el estado del docente seleccionado.
                    const docente = docentes.find(d => d.cedula_docente === cedula); // Esta línea sirve para buscar el docente por cédula.
                    setNombreDocenteSeleccionado(docente ? docente.nombre_docente : ''); // Esta línea sirve para guardar el nombre del docente seleccionado.
                  }}
                >
                  <option value="">Seleccione un docente</option> {/* Esta línea sirve para mostrar la opción por defecto. */}
                  {docentes.map(docente => ( // Esta línea sirve para iterar y mostrar docentes.
                    <option key={docente.cedula_docente} value={docente.cedula_docente}> {/* Esta línea sirve para renderizar una opción por docente. */}
                      {`${docente.nombre_docente} (${docente.cedula_docente})`} {/* Esta línea sirve para mostrar nombre y cédula. */}
                    </option>
                  ))}
                </select>

                <p className="fs-5 mt-4">Podrás evaluar en la siguiente escala:</p> {/* Esta línea sirve para introducir la escala. */}
                <ol className="text-start mx-auto" style={{ maxWidth: 720, lineHeight: 1.6 }}> {/* Esta línea sirve para listar la escala con estilo. */}
                  <li>No cumple con los criterios mínimos. Hay falta de preparación o compromiso.</li> {/* Esta línea sirve para mostrar la escala 1. */}
                  <li>Desempeño insuficiente. Requiere mejora significativa en varios aspectos.</li> {/* Esta línea sirve para mostrar la escala 2. */}
                  <li>Cumple parcialmente con lo esperado. Hay áreas importantes por mejorar.</li> {/* Esta línea sirve para mostrar la escala 3. */}
                  <li>Cumple adecuadamente. Presenta un desempeño sólido y responsable.</li> {/* Esta línea sirve para mostrar la escala 4. */}
                  <li>Supera las expectativas. Demuestra preparación, claridad y buena pedagogía.</li> {/* Esta línea sirve para mostrar la escala 5. */}
                  <li>Desempeño excepcional. Inspira, motiva y aplica buenas prácticas continuamente.</li> {/* Esta línea sirve para mostrar la escala 6. */}
                </ol>

                <button className="btn btn-outline-danger mt-4" onClick={logout}> 🔓 Cerrar sesión </button> {/* Esta línea sirve para crear el botón de cerrar sesión. */}
              </div> {/* Esta línea sirve para cerrar el cuerpo de la tarjeta. */}
            </div> {/* Esta línea sirve para cerrar la tarjeta. */}
          </div> {/* Esta línea sirve para cerrar la columna. */}
        </div> {/* Esta línea sirve para cerrar la fila. */}
      </div> {/* Esta línea sirve para cerrar el contenedor principal. */}

      {/* Aquí se renderiza el formulario de preguntas o el mensaje de éxito */}
      {!formEnviado && ( // Esta línea sirve para mostrar el formulario mientras no se haya enviado.
        <form className="container mt-4" onSubmit={handleSubmit}> {/* Esta línea sirve para renderizar el formulario de evaluación. */}
          {preguntasTexto.map((texto, index) => ( // Esta línea sirve para iterar sobre las preguntas.
            <div key={index} className="mb-4"> {/* Esta línea sirve para agrupar cada pregunta con margen. */}
              <label className="form-label fw-bold">{texto}</label> {/* Esta línea sirve para mostrar el texto de la pregunta. */}
              <select
                name={`p${index + 1}`} // Esta línea sirve para identificar la respuesta de la pregunta.
                className="form-select" // Esta línea sirve para aplicar estilos de Bootstrap.
                value={respuestas[`p${index + 1}`] || ''} // Esta línea sirve para enlazar el valor del select con el estado.
                onChange={handleChangeRespuesta} // Esta línea sirve para manejar cambios en la respuesta.
                disabled={!docenteSeleccionado} // Deshabilitar si no se ha seleccionado un docente
              >
                <option value="">Selecciona una opción</option> {/* Esta línea sirve para la opción vacía inicial. */}
                <option value="1">No cumple con los criterios mínimos. Hay falta de preparación o compromiso.</option> {/* Esta línea sirve para la opción 1. */}
                <option value="2">Desempeño insuficiente. Requiere mejora significativa en varios aspectos</option> {/* Esta línea sirve para la opción 2. */}
                <option value="3">Cumple parcialmente con lo esperado. Hay áreas importantes por mejorar.</option> {/* Esta línea sirve para la opción 3. */}
                <option value="4">Cumple adecuadamente. Presenta un desempeño sólido y responsable.</option> {/* Esta línea sirve para la opción 4. */}
                <option value="5">Supera las expectativas. Demuestra preparación, claridad y buena pedagogía.</option> {/* Esta línea sirve para la opción 5. */}
                <option value="6">Desempeño excepcional. Inspira, motiva y aplica buenas prácticas continuamente.</option> {/* Esta línea sirve para la opción 6. */}
              </select>
            </div>
          ))}

          <textarea
            placeholder="Observaciones" // Esta línea sirve para mostrar un placeholder en el textarea.
            className="form-control mb-3" // Esta línea sirve para aplicar estilos al textarea.
            value={observacionesGenerales} // Esta línea sirve para enlazar el valor con el estado.
            onChange={(e) => setObservacionesGenerales(e.target.value)} // Esta línea sirve para actualizar el estado al escribir.
            disabled={!docenteSeleccionado} // Deshabilitar si no se ha seleccionado un docente
          />

          <button
            className="btn btn-primary w-100" // Esta línea sirve para aplicar estilos al botón de enviar.
            disabled={!formularioCompleto()} // Esta línea sirve para deshabilitar si faltan respuestas o no hay docente.
          >
            {formularioCompleto() ? 'Enviar encuesta' : 'Por favor, responde todas las preguntas'} {/* Esta línea sirve para cambiar el texto según el estado. */}
          </button>
        </form>
      )}

      {formEnviado && ( // Esta línea sirve para mostrar el bloque de éxito cuando el envío fue correcto.
        <div className="alert alert-success mt-3 text-center"> {/* Esta línea sirve para mostrar el mensaje de éxito. */}
          <div className="alert alert-success mt-3 text-center" role="alert"> {/* Esta línea sirve para un bloque visual de confirmación. */}
            <div className="d-flex align-items-center justify-content-center gap-2"> {/* Esta línea sirve para alinear icono y texto. */}
              <span>✅</span> {/* Esta línea sirve para mostrar un icono. */}
              <div> {/* Esta línea sirve para envolver textos del resultado. */}
                <strong>Encuesta enviada correctamente</strong> {/* Esta línea sirve para el título del éxito. */}
                <div className="mt-1"> {/* Esta línea sirve para separar el detalle. */}
                  <strong>Docente:</strong> {nombreDocenteSeleccionado || '—'} <br /> {/* Esta línea sirve para mostrar el nombre. */}
                  <strong>Cédula:</strong> {docenteSeleccionado || '—'} {/* Esta línea sirve para mostrar la cédula. */}
                </div>
              </div>
            </div>
            <div className="d-flex gap-2 justify-content-center mt-3"> {/* Esta línea sirve para un contenedor de acciones futuras. */}
              {/* 👉 Botón que podría ir a /CoordinadorPar (pendiente de implementación) */}
            </div>
          </div>
          <button
            className="btn btn-secondary mt-3" // Esta línea sirve para aplicar estilos al botón.
            onClick={() => setFormEnviado(false)} // Esta línea sirve para permitir evaluar otro docente.
          >
            Evaluar otro docente
          </button>
        </div>
      )}
    </Layout>
  ); // Esta línea sirve para cerrar el return del componente.
} // Esta línea sirve para cerrar la declaración del componente por defecto.
