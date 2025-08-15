// Importaciones
import { useEffect, useState } from 'react'; // esta linea sirve para importar hooks de React para manejar estado y efectos.
import Layout from '../Layout/Layout'; // esta linea sirve para importar el componente de diseño base de la app.
import 'bootstrap/dist/css/bootstrap.min.css'; // esta linea sirve para importar estilos de Bootstrap.
import '../App.css'; // esta linea sirve para importar estilos personalizados de la app.
import { useAuth } from '../auth/AuthProvider'; // esta linea sirve para importar el contexto de autenticación.
import { useNavigate } from 'react-router-dom'; // esta linea sirve para importar la función de navegación entre rutas.

// Config
const RUTA_BACK = import.meta.env.VITE_RUTA_BACK as string; // esta linea sirve para leer la URL base del backend desde .env de Vite.

// Lista de preguntas
const preguntasTexto = [ // esta linea sirve para iniciar un array con las preguntas.
  "Orienta a los docentes en el uso de herramientas digitales para la enseñanza.", // esta linea sirve para agregar la pregunta 1.
  "Emplea herramientas digitales para tomar decisiones basadas en datos del programa.", // esta linea sirve para agregar la pregunta 2.
  "Lidera espacios de formación sobre el uso de tecnologías digitales.", // esta linea sirve para agregar la pregunta 3.
  "Promueve entre los docentes el uso de plataformas digitales institucionales.", // esta linea sirve para agregar la pregunta 4.
  "Integra criterios de accesibilidad digital en los procedimientos académicos del programa.", // esta linea sirve para agregar la pregunta 5.
  "El líder identifica señales tempranas de conflicto en el equipo docente.", // esta linea sirve para agregar la pregunta 6.
  "Aborda los conflictos de manera oportuna cuando afectan el ambiente académico.", // esta linea sirve para agregar la pregunta 7.
  "Facilita espacios de diálogo respetuoso entre las partes en conflicto.", // esta linea sirve para agregar la pregunta 8.
  "Realiza seguimiento a los acuerdos establecidos después de una situación de conflicto.", // esta linea sirve para agregar la pregunta 9.
  "Fomenta prácticas colaborativas para prevenir conflictos recurrentes.", // esta linea sirve para agregar la pregunta 10.
  "El líder expresa sus ideas de forma clara y comprensible.", // esta linea sirve para agregar la pregunta 11.
  "Comunica sus decisiones con respeto hacia todos los actores institucionales.", // esta linea sirve para agregar la pregunta 12.
  "Escucha con atención las opiniones y necesidades del equipo docente.", // esta linea sirve para agregar la pregunta 13.
  "Adapta su forma de comunicarse según las características del interlocutor.", // esta linea sirve para agregar la pregunta 14.
  "Mantiene una actitud receptiva durante las conversaciones con el equipo docente.", // esta linea sirve para agregar la pregunta 15.
  "El líder define objetivos claros y metas medibles en los planes del programa.", // esta linea sirve para agregar la pregunta 16.
  "Establece responsables claros para las tareas planificadas.", // esta linea sirve para agregar la pregunta 17.
  "Asegura la articulación entre metas, tiempos y recursos en la planeación.", // esta linea sirve para agregar la pregunta 18.
  "Utiliza herramientas de planificación para hacer seguimiento al avance del programa.", // esta linea sirve para agregar la pregunta 19.
  "Evalúa periódicamente el cumplimiento de los planes establecidos.", // esta linea sirve para agregar la pregunta 20.
  "El líder demuestra dominio profundo sobre los contenidos del área que orienta.", // esta linea sirve para agregar la pregunta 21.
  "Se mantiene al tanto de las tendencias y cambios en su campo disciplinar.", // esta linea sirve para agregar la pregunta 22.
  "Promueve el diálogo entre la teoría y la práctica en el equipo docente.", // esta linea sirve para agregar la pregunta 23.
  "Apoya al equipo docente en asuntos conceptuales del área que lidera.", // esta linea sirve para agregar la pregunta 24.
  "Fortalece el rigor académico del programa mediante su conocimiento disciplinar.", // esta linea sirve para agregar la pregunta 25.
  "El líder coordina de manera integrada los procesos académicos y administrativos.", // esta linea sirve para agregar la pregunta 26.
  "Articula adecuadamente las actividades académicas con los procesos administrativos.", // esta linea sirve para agregar la pregunta 27.
  "Da seguimiento riguroso a los procesos del programa que lidera.", // esta linea sirve para agregar la pregunta 28.
  "Administra de manera planificada los recursos del programa.", // esta linea sirve para agregar la pregunta 29.
  "Responde con oportunidad y eficacia a las demandas administrativas del programa.", // esta linea sirve para agregar la pregunta 30.
  "El líder identifica las necesidades formativas del equipo con base en evidencias.", // esta linea sirve para agregar la pregunta 31.
  "Ofrece retroalimentación pedagógica contextualizada y constructiva.", // esta linea sirve para agregar la pregunta 32.
  "Fomenta la reflexión pedagógica y el aprendizaje entre pares.", // esta linea sirve para agregar la pregunta 33.
  "Brinda orientaciones pedagógicas pertinentes para fortalecer la práctica docente.", // esta linea sirve para agregar la pregunta 34.
  "Acompaña a los docentes en la implementación de nuevas estrategias pedagógicas.", // esta linea sirve para agregar la pregunta 35.
  "El líder comunica una visión clara y compartida del propósito institucional.", // esta linea sirve para agregar la pregunta 36.
  "Toma decisiones oportunas y con criterios éticos.", // esta linea sirve para agregar la pregunta 37.
  "Estimula el sentido de propósito compartido entre los docentes del programa.", // esta linea sirve para agregar la pregunta 38.
  "Muestra coherencia entre su discurso y sus acciones como líder.", // esta linea sirve para agregar la pregunta 39.
  "Se desempeña como referente por su capacidad de gestión y orientación." // esta linea sirve para agregar la pregunta 40.
];

// Tipos/Interfaces
interface ServerResponse { // esta linea sirve para definir la interfaz que describe la respuesta esperada del servidor.
  acceso: boolean; // esta linea sirve para indicar si el acceso fue exitoso.
  mensaje: string; // esta linea sirve para guardar el mensaje de respuesta.
  docente: string; // esta linea sirve para guardar el nombre del docente.
  cedula_docente: string; // esta linea sirve para guardar la cédula del docente.
  lite: string; // esta linea sirve para guardar el nombre del LITE.
  cedula_lite: string; // esta linea sirve para guardar la cédula del LITE.
}

type RespuestasState = { [key: string]: string }; // esta linea sirve para definir el tipo del estado de respuestas.

// Componente
export default function Dashboard() { // esta linea sirve para definir el componente principal del dashboard.
  const { setIsAuthenticated } = useAuth(); // esta linea sirve para obtener la función que actualiza la autenticación.
  const navigate = useNavigate(); // esta linea sirve para poder navegar entre rutas.

  const [formEnviado, setFormEnviado] = useState(false); // esta linea sirve para saber si el formulario fue enviado.
  const [cedula, setCedula] = useState(''); // esta linea sirve para guardar la cédula del usuario.
  const [observacionesGenerales, setObservacionesGenerales] = useState(''); // esta linea sirve para guardar las observaciones generales.
  const [respuestas, setRespuestas] = useState<RespuestasState>({ // esta linea sirve para inicializar todas las respuestas vacías.
    p1: '', p2: '', p3: '', p4: '', p5: '',
    p6: '', p7: '', p8: '', p9: '', p10: '',
    p11: '', p12: '', p13: '', p14: '', p15: '',
    p16: '', p17: '', p18: '', p19: '', p20: '',
    p21: '', p22: '', p23: '', p24: '', p25: '',
    p26: '', p27: '', p28: '', p29: '', p30: '',
    p31: '', p32: '', p33: '', p34: '', p35: '',
    p36: '', p37: '', p38: '', p39: '', p40: ''
  }); // esta linea sirve para cerrar la inicialización del estado de respuestas.
  const [datosRespuesta, setDatosRespuesta] = useState<ServerResponse | null>(null); // esta linea sirve para guardar la respuesta del servidor.

  useEffect(() => { // esta linea sirve para ejecutar código cuando el componente se monta.
    const storedCedula = localStorage.getItem('cedula'); // esta linea sirve para obtener la cédula guardada en el almacenamiento local.
    if (storedCedula) { // esta linea sirve para verificar si hay cédula guardada.
      setCedula(storedCedula); // esta linea sirve para actualizar el estado con la cédula guardada.
    }
  }, []); // esta linea sirve para que el efecto se ejecute una sola vez.

  const logout = () => { // esta linea sirve para cerrar la sesión del usuario.
    localStorage.removeItem('auth'); // esta linea sirve para borrar el token de autenticación.
    localStorage.removeItem('cedula'); // esta linea sirve para borrar la cédula guardada.
    setIsAuthenticated(false); // esta linea sirve para actualizar el estado de autenticación a falso.
    navigate('/'); // esta linea sirve para redirigir al inicio de sesión.
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => { // esta linea sirve para manejar el cambio en los select.
    const { name, value } = e.target; // esta linea sirve para obtener el nombre y valor del campo modificado.
    setRespuestas((prev) => ({ ...prev, [name]: value })); // esta linea sirve para actualizar la respuesta correspondiente.
  };

  const handleSubmit = async (e: React.FormEvent) => { // esta linea sirve para manejar el envío del formulario.
    e.preventDefault(); // esta linea sirve para evitar la recarga de la página.

    const data = preguntasTexto.map((pregunta, index) => ({ // esta linea sirve para construir un array con pregunta y respuesta.
      pregunta, // esta linea sirve para asignar el texto de la pregunta.
      respuesta: respuestas[`p${index + 1}` as keyof RespuestasState] // esta linea sirve para obtener la respuesta correspondiente.
    })); // esta linea sirve para cerrar el mapeo de preguntas.

    const payload = { // esta linea sirve para preparar el objeto que se enviará al servidor.
      cedula,
      respuestas: data,
      observaciones: observacionesGenerales
    }; // esta linea sirve para cerrar el objeto payload.

    // console.log('📦 JSON a enviar:', JSON.stringify(payload, null, 2)); // esta linea sirve para depurar el JSON antes de enviarlo (comentada).

    const confirmar = window.confirm('¿Deseas enviar este formulario? '); // esta linea sirve para confirmar antes de enviar.
    if (!confirmar) return; // esta linea sirve para cancelar si el usuario no confirma.

    try {
      const res = await fetch(`${RUTA_BACK}/Respuestas`, { // esta linea sirve para enviar el formulario al backend.
        method: 'POST', // esta linea sirve para indicar que la petición es POST.
        headers: { 'Content-Type': 'application/json' }, // esta linea sirve para indicar que se envía JSON.
        body: JSON.stringify(payload) // esta linea sirve para enviar los datos en formato JSON.
      }); // esta linea sirve para cerrar la configuración del fetch.

      const dataRes: ServerResponse = await res.json(); // esta linea sirve para convertir la respuesta a JSON.
      // console.log('✅ Respuesta del servidor:', dataRes); // esta linea sirve para depurar la respuesta del backend (comentada).

      if (dataRes.acceso) { // esta linea sirve para verificar si el acceso fue exitoso.
        alert('Respuestas enviadas correctamente'); // esta linea sirve para mostrar confirmación.
        setFormEnviado(true); // esta linea sirve para indicar que ya se envió el formulario.
        setDatosRespuesta(dataRes); // esta linea sirve para guardar la respuesta del servidor.
      } else {
        alert('El servidor respondió con un error'); // esta linea sirve para indicar que hubo un problema.
      }
    } catch (err) {
      console.error('❌ Error al enviar:', err); // esta linea sirve para mostrar el error en consola.
      alert('Error al enviar respuestas'); // esta linea sirve para notificar error al usuario.
    }
  };

  const formularioCompleto = () => { // esta linea sirve para validar si todas las preguntas tienen respuesta.
    return Object.values(respuestas).every((valor) => valor !== ''); // esta linea sirve para devolver true si todas las respuestas están llenas.
  };

  const renderPregunta = (id: number, texto: string) => ( // esta linea sirve para renderizar cada pregunta.
    <>
      {/* esta linea sirve para crear el contenedor de la pregunta. */}
      <div id={`pregunta${id}`} className="mb-4" key={id}>
        {/* esta linea sirve para mostrar el texto de la pregunta. */}
        <label htmlFor={`p${id}_opciones`} className="form-label fw-bold">
          {texto} {/* esta linea sirve para mostrar la pregunta. */}
        </label>
        {/* esta linea sirve para mostrar el selector de opciones. */}
        <select
          id={`p${id}_opciones`}
          name={`p${id}`}
          className="form-select mb-2"
          value={respuestas[`p${id}` as keyof RespuestasState]}
          onChange={handleChange}
        >
          <option value="">Seleccione una opción</option> {/* esta linea sirve para mostrar la opción vacía. */}
          <option value="1">No cumple con los criterios mínimos. Hay falta de preparación o compromiso.</option> {/* esta linea sirve para mostrar la opción 1. */}
          <option value="2">Desempeño insuficiente. Requiere mejora significativa en varios aspectos.</option> {/* esta linea sirve para mostrar la opción 2. */}
          <option value="3">Cumple parcialmente con lo esperado. Hay áreas importantes por mejorar.</option> {/* esta linea sirve para mostrar la opción 3. */}
          <option value="4">Cumple adecuadamente. Presenta un desempeño sólido y responsable.</option> {/* esta linea sirve para mostrar la opción 4. */}
          <option value="5">Supera las expectativas. Demuestra preparación, claridad y buena pedagogía.</option> {/* esta linea sirve para mostrar la opción 5. */}
          <option value="6">Desempeño excepcional. Inspira, motiva y aplica buenas prácticas continuamente.</option> {/* esta linea sirve para mostrar la opción 6. */}
        </select> {/* esta linea sirve para cerrar el select. */}
      </div>
    </>
  ); // esta linea sirve para cerrar la función de render de pregunta.

  return ( // esta linea sirve para devolver el contenido visual del componente.
    <Layout> {/* esta linea sirve para envolver el contenido en el diseño base. */}
      {/* esta linea sirve para crear el contenedor principal. */}
      <div className="container py-5">
        {/* esta linea sirve para centrar el contenido. */}
        <div className="row justify-content-center">
          {/* esta linea sirve para definir el ancho de la tarjeta. */}
          <div className="col-12 col-lg-8">
            {/* esta linea sirve para crear la tarjeta. */}
            <div className="card shadow-sm border-0">
              {/* esta linea sirve para centrar el contenido de la tarjeta. */}
              <div className="card-body text-center">
                <h1 className="mb-4 text-success">📊 En este espacio podrás evaluar a tu LITE</h1> {/* esta linea sirve para mostrar el título. */}
                <p className="fs-5 mb-1">Tu sesión está activa con la cédula:</p> {/* esta linea sirve para mostrar el texto de la cédula. */}
                <p className="fw-bold fs-4 text-success">{cedula || 'No disponible'}</p> {/* esta linea sirve para mostrar la cédula o texto alterno. */}
                <p className="fs-5 mt-4">Podrás evaluar a tu LITE en la siguiente escala:</p> {/* esta linea sirve para introducir la escala de evaluación. */}
                {/* esta linea sirve para listar las opciones de evaluación. */}
                <ol className="text-start mx-auto" style={{ maxWidth: 720, lineHeight: 1.6 }}>
                  <li>No cumple con los criterios mínimos. Hay falta de preparación o compromiso.</li> {/* esta linea sirve para mostrar la escala 1. */}
                  <li>Desempeño insuficiente. Requiere mejora significativa en varios aspectos.</li> {/* esta linea sirve para mostrar la escala 2. */}
                  <li>Cumple parcialmente con lo esperado. Hay áreas importantes por mejorar.</li> {/* esta linea sirve para mostrar la escala 3. */}
                  <li>Cumple adecuadamente. Presenta un desempeño sólido y responsable.</li> {/* esta linea sirve para mostrar la escala 4. */}
                  <li>Supera las expectativas. Demuestra preparación, claridad y buena pedagogía.</li> {/* esta linea sirve para mostrar la escala 5. */}
                  <li>Desempeño excepcional. Inspira, motiva y aplica buenas prácticas continuamente.</li> {/* esta linea sirve para mostrar la escala 6. */}
                </ol> {/* esta linea sirve para cerrar la lista. */}
                <button className="btn btn-outline-danger mt-4" onClick={logout}> 🔓 Cerrar sesión </button> {/* esta linea sirve para crear el botón de cerrar sesión. */}
              </div> {/* esta linea sirve para cerrar el body de la tarjeta. */}
            </div> {/* esta linea sirve para cerrar la tarjeta. */}
          </div> {/* esta linea sirve para cerrar la columna. */}
        </div> {/* esta linea sirve para cerrar la fila. */}
      </div> {/* esta linea sirve para cerrar el contenedor principal. */}

      {formEnviado ? ( // esta linea sirve para mostrar el mensaje de éxito si el formulario fue enviado.
        // esta linea sirve para centrar el mensaje de éxito.
        <div className="container mt-5 text-center">
          <h2 className="text-success">✅ Formulario enviado correctamente</h2> {/* esta linea sirve para mostrar mensaje de éxito. */}
          <div className="card"> {/* esta linea sirve para mostrar la tarjeta con datos de respuesta. */}
            <div className="card-body"> {/* esta linea sirve para el contenido de la tarjeta. */}
              {datosRespuesta && ( // esta linea sirve para mostrar los datos devueltos por el servidor si existen.
                <>
                  <p><strong>Docente:</strong> {datosRespuesta.docente}</p> {/* esta linea sirve para mostrar el docente. */}
                  <p><strong>Cédula Docente:</strong> {datosRespuesta.cedula_docente}</p> {/* esta linea sirve para mostrar cédula docente. */}
                  <p><strong>Lite:</strong> {datosRespuesta.lite}</p> {/* esta linea sirve para mostrar lite. */}
                  <p><strong>Cédula Lite:</strong> {datosRespuesta.cedula_lite}</p> {/* esta linea sirve para mostrar cédula lite. */}
                </>
              )}
            </div> {/* esta linea sirve para cerrar el body de la tarjeta. */}
          </div> {/* esta linea sirve para cerrar la tarjeta. */}
          <p>Gracias por tu participación.</p> {/* esta linea sirve para mostrar mensaje de agradecimiento. */}
        </div>
      ) : (
        // esta linea sirve para mostrar el formulario.
        <form className="container mt-4" onSubmit={handleSubmit}>
          {preguntasTexto.map((texto, index) => renderPregunta(index + 1, texto))} {/* esta linea sirve para renderizar todas las preguntas. */}
          {/* esta linea sirve para agrupar el campo de observaciones. */}
          <div className="mb-4">
            <label htmlFor="observaciones" className="form-label fw-bold">OBSERVACIONES GENERALES</label> {/* esta linea sirve para mostrar etiqueta de observaciones. */}
            {/* esta linea sirve para el control de texto de observaciones. */}
            <textarea
              id="observaciones"
              name="observaciones"
              className="form-control"
              rows={4}
              value={observacionesGenerales}
              onChange={(e) => setObservacionesGenerales(e.target.value)}
            />
          </div> {/* esta linea sirve para cerrar el bloque de observaciones. */}
          <button
            type="submit" // esta linea sirve para definir el botón como submit.
            className="btn btn-primary w-100" // esta linea sirve para aplicar estilos al botón.
            disabled={!formularioCompleto()} // esta linea sirve para deshabilitar el botón si faltan respuestas.
          >
            {formularioCompleto() ? 'Enviar' : 'Responde todas las preguntas'} {/* esta linea sirve para cambiar el texto según el estado. */}
          </button> {/* esta linea sirve para cerrar el botón. */}
        </form>
      )}
    </Layout>
  ); // esta linea sirve para cerrar el return del componente.
}
