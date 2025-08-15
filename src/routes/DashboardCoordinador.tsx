// 📁 src/routes/DashboardLite.tsx
import { useEffect, useState } from 'react'; // esta línea sirve para importar hooks de React para manejar estado y efectos
import Layout from '../Layout/Layout'; // esta línea sirve para importar el layout general de la aplicación
import 'bootstrap/dist/css/bootstrap.min.css'; // esta línea sirve para importar estilos de Bootstrap
import '../App.css'; // esta línea sirve para importar estilos personalizados
import { useAuth } from '../auth/AuthProvider'; // esta línea sirve para usar el contexto de autenticación
import { useNavigate, Link } from 'react-router-dom'; // esta línea sirve para manejar navegación y enlaces

// esta línea sirve para leer la URL base del backend desde las variables de entorno
const RUTA_BACK = import.meta.env.VITE_RUTA_BACK;

// Lista de preguntas de evaluación (sin "OBSERVACIONES")
const preguntasTexto = [
  'Integra herramientas digitales en su planeación académica',
  'Adapta su trabajo a plataformas tecnológicas institucionales',
  'Busca apoyo cuando enfrenta dificultades tecnológicas',
  'Usa recursos digitales para organizar su información',
  'Aplica tecnología para mejorar la calidad del trabajo',
  'Detecta a tiempo situaciones que pueden generar conflicto',
  'Escucha con apertura a todas las partes involucradas',
  'Promueve el diálogo para resolver desacuerdos',
  'Interviene con imparcialidad cuando media en conflictos',
  'Gestiona conflictos sin afectar la calidad del trabajo académico',
  'Comunica sus ideas de forma clara y precisa',
  'Aporta en reuniones con intervenciones claras y pertinentes',
  'Ofrece retroalimentación constructiva a sus pares y estudiantes',
  'Evita malentendidos gracias a su claridad al hablar o escribir',
  'Se expresa con respeto, incluso en los desacuerdos',
  'Distribuye el tiempo de manera eficiente para atender distintas responsabilidades', // esta línea sirve para agregar la pregunta 16
  'Se anticipa a los requerimientos académicos del periodo',
  'Ajusta su planificación cuando surgen imprevistos',
  'Prioriza tareas de forma efectiva según las necesidades del contexto',
  'Organiza su trabajo considerando tiempos y recursos disponibles',
  'Demuestra dominio de los contenidos de su área disciplinar',
  'Contribuye al fortalecimiento del conocimiento colectivo del equipo',
  'Propone estrategias académicas con base en evidencias',
  'Estimula el análisis crítico y riguroso en su comunidad docente',
  'Es considerado un referente técnico y académico dentro de su disciplina',
  'Coordina con eficiencia los procesos académicos de su programa',
  'Supervisa con regularidad el cumplimiento de tareas clave',
  'Toma decisiones informadas y oportunas en su rol',
  'Da seguimiento riguroso a los procesos bajo su responsabilidad',
  'Organiza el trabajo del equipo docente de forma equilibrada',
  'Propone acciones formativas relevantes y contextualizadas',
  'Genera condiciones para el desarrollo profesional',
  'Da orientaciones prácticas y bien fundamentadas',
  'Articula formación docente con objetivos institucionales',
  'Se involucra activamente en el fortalecimiento del talento académico',
  'Interviene con firmeza y respeto cuando es necesario',
  'Motiva a otros a superar desafíos con actitud positiva',
  'Fomenta el sentido de propósito compartido',
  'Reconoce el aporte de cada integrante del equipo',
  'Escucha y considera las ideas del equipo en las decisiones'
];

interface ServerResponse {
  acceso: boolean;
  mensaje: string;
}

type RespuestasState = { [key: string]: string };
type LiteItem = { cedula_lite: string; nombre_lite: string };

export default function DashboardLite() {
  const { isAuthenticated, setIsAuthenticated } = useAuth(); // esta línea sirve para obtener y actualizar el estado de autenticación
  const navigate = useNavigate(); // esta línea sirve para redirigir entre rutas

  // --- Estados ---
  const [formEnviado, setFormEnviado] = useState(false); // esta línea sirve para indicar si el formulario fue enviado
  const [cedulaLogin, setCedulaLogin] = useState(''); // esta línea sirve para guardar la cédula del usuario logueado
  const [liteSeleccionado, setLiteSeleccionado] = useState(''); // esta línea sirve para guardar el LITE seleccionado
  const [nombreLiteSeleccionado, setNombreLiteSeleccionado] = useState(''); // esta línea sirve para guardar el nombre del LITE seleccionado
  const [observacionesGenerales, setObservacionesGenerales] = useState(''); // esta línea sirve para guardar las observaciones
  const [respuestas, setRespuestas] = useState<RespuestasState>({}); // esta línea sirve para guardar las respuestas de las preguntas
  const [lites, setLites] = useState<LiteItem[]>([]); // esta línea sirve para guardar la lista de LITEs disponibles
  const [enviando, setEnviando] = useState(false); // esta línea sirve para indicar si se está enviando el formulario

  // esta línea sirve para cargar la cédula almacenada en localStorage al iniciar
  useEffect(() => {
    const storedCedula = localStorage.getItem('cedula');
    if (storedCedula) {
      setCedulaLogin(storedCedula);
    }
  }, [isAuthenticated]);

  // esta línea sirve para inicializar todas las respuestas en "1" al seleccionar un LITE
  useEffect(() => {
    if (liteSeleccionado) {
      const inicial: RespuestasState = {};
      preguntasTexto.forEach((_, i) => (inicial[`p${i + 1}`] = '1'));
      setRespuestas(inicial);
    } else {
      setRespuestas({});
    }
  }, [liteSeleccionado]);

  // esta línea sirve para cargar los LITEs disponibles desde el backend
  useEffect(() => {
    if (!cedulaLogin) return;
    fetch(`${RUTA_BACK}/LiteEvaluados`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cedula: cedulaLogin })
    })
      .then((res) => res.json())
      .then((data) => setLites(data))
      .catch((err) => console.error('❌ Error al cargar lites:', err));
  }, [cedulaLogin]);

  // esta línea sirve para cerrar la sesión y redirigir al login
  const logout = () => {
    localStorage.removeItem('auth');
    setIsAuthenticated(false);
    navigate('/');
  };

  // esta línea sirve para actualizar el valor de una respuesta seleccionada
  const handleChangeRespuesta = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRespuestas((prev) => ({ ...prev, [name]: value }));
  };

  // esta línea sirve para manejar el envío del formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = preguntasTexto.map((pregunta, index) => ({
      pregunta,
      respuesta: respuestas[`p${index + 1}`]
    }));

    const payload = {
      evaluador: cedulaLogin,     // coordinador
      evaluado: liteSeleccionado, // LITE
      respuestas: data,
      observaciones: observacionesGenerales
    };

    try {
      setEnviando(true);
      const res = await fetch(`${RUTA_BACK}/recibeEncuestasCoordinadorAlite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result: ServerResponse = await res.json();
      if (result.acceso) {
        const lite = lites.find((l) => l.cedula_lite === liteSeleccionado);
        if (lite) setNombreLiteSeleccionado(lite.nombre_lite);

        setLites((prev) => prev.filter((l) => l.cedula_lite !== liteSeleccionado));
        setLiteSeleccionado('');
        setRespuestas({});
        setObservacionesGenerales('');
        setFormEnviado(true);
      } else {
        alert(result.mensaje || 'Error al enviar encuesta');
      }
    } catch (err) {
      console.error('❌ Error al enviar encuesta:', err);
      alert('Error al enviar encuesta');
    } finally {
      setEnviando(false);
    }
  };

  // esta línea sirve para validar si todas las preguntas están respondidas
  const formularioCompleto = () =>
    !!liteSeleccionado && preguntasTexto.every((_, index) => !!respuestas[`p${index + 1}`]);

  return (
    <Layout>
      {/* 🔀 Botón para ir a la pantalla de pares */}
      <div className="d-flex justify-content-end mb-3">
        <Link to="/CoordiandorPar" className="btn btn-outline-success">
          Evaluar coordinadores pares
        </Link>
      </div>

      {/* Encabezado con cédula e instrucciones */}
      <div className="card mb-4">
        <div className="card-body text-center">
          <h1 className="mb-3 text-success">📊 Evaluación de desempeño (LITE)</h1>
          <p className="fs-6 mb-1">Tu sesión está activa con la cédula:</p>
          <p className="fw-bold fs-5 text-success">{cedulaLogin || 'No disponible'}</p>

          <p className="fs-6 mt-3 mb-2">Escala de evaluación:</p>
          <ol className="text-start mx-auto mb-0" style={{ maxWidth: 720, lineHeight: 1.6 }}>
                <option value="">Selecciona una opción</option> {/* Esta línea sirve para la opción vacía inicial. */}
                <option value="1">No cumple con los criterios mínimos. Hay falta de preparación o compromiso.</option> {/* Esta línea sirve para la opción 1. */}
                <option value="2">Desempeño insuficiente. Requiere mejora significativa en varios aspectos</option> {/* Esta línea sirve para la opción 2. */}
                <option value="3">Cumple parcialmente con lo esperado. Hay áreas importantes por mejorar.</option> {/* Esta línea sirve para la opción 3. */}
                <option value="4">Cumple adecuadamente. Presenta un desempeño sólido y responsable.</option> {/* Esta línea sirve para la opción 4. */}
                <option value="5">Supera las expectativas. Demuestra preparación, claridad y buena pedagogía.</option> {/* Esta línea sirve para la opción 5. */}
                <option value="6">Desempeño excepcional. Inspira, motiva y aplica buenas prácticas continuamente.</option> {/* Esta línea sirve para la opción 6. */}
          </ol>

          <button className="btn btn-outline-danger mt-3" onClick={logout}>
            🔓 Cerrar sesión
          </button>
        </div>
      </div>

      {/* Formulario */}
      {!formEnviado ? (
        <>
          {/* Selección de LITE */}
          <div className="mb-3">
            <label htmlFor="selectLite" className="form-label fw-semibold">
              Selecciona un docente (LITE) para evaluar
            </label>
            <select
              id="selectLite"
              className="form-select"
              value={liteSeleccionado}
              onChange={(e) => {
                const cedula = e.target.value;
                setLiteSeleccionado(cedula);
                const lite = lites.find((l) => l.cedula_lite === cedula);
                setNombreLiteSeleccionado(lite ? lite.nombre_lite : '');
              }}
            >
              <option value="">Seleccione un LITE</option>
              {lites.map((lite) => (
                <option key={lite.cedula_lite} value={lite.cedula_lite}>
                  {`${lite.nombre_lite} (${lite.cedula_lite})`}
                </option>
              ))}
            </select>
          </div>

          {/* Preguntas */}
          <form onSubmit={handleSubmit}>
            {preguntasTexto.map((texto, index) => (
              <div key={index} className="mb-4">
                <label htmlFor={`p${index + 1}`} className="form-label fw-bold">
                  {texto}
                </label>
                <select
                  id={`p${index + 1}`}
                  name={`p${index + 1}`}
                  className="form-select"
                  value={respuestas[`p${index + 1}`] || ''}
                  onChange={handleChangeRespuesta}
                >
                  <option value="">Seleccione una opción</option> {/* esta linea sirve para mostrar la opción vacía. */}
                  <option value="1">No cumple con los criterios mínimos. Hay falta de preparación o compromiso.</option> {/* esta linea sirve para mostrar la opción 1. */}
                  <option value="2">Desempeño insuficiente. Requiere mejora significativa en varios aspectos.</option> {/* esta linea sirve para mostrar la opción 2. */}
                  <option value="3">Cumple parcialmente con lo esperado. Hay áreas importantes por mejorar.</option> {/* esta linea sirve para mostrar la opción 3. */}
                  <option value="4">Cumple adecuadamente. Presenta un desempeño sólido y responsable.</option> {/* esta linea sirve para mostrar la opción 4. */}
                  <option value="5">Supera las expectativas. Demuestra preparación, claridad y buena pedagogía.</option> {/* esta linea sirve para mostrar la opción 5. */}
                  <option value="6">Desempeño excepcional. Inspira, motiva y aplica buenas prácticas continuamente.</option> {/* esta linea sirve para mostrar la opción 6. */}
        
                </select>
              </div>
            ))}

            <label htmlFor="obs" className="form-label fw-bold">
              Observaciones
            </label>
            <textarea
              id="obs"
              placeholder="Escriba aquí sus observaciones generales"
              className="form-control mb-3"
              value={observacionesGenerales}
              onChange={(e) => setObservacionesGenerales(e.target.value)}
            />

            <button className="btn btn-primary w-100" disabled={!formularioCompleto() || enviando}>
              {enviando ? 'Enviando…' : formularioCompleto() ? 'Enviar encuesta' : 'Por favor, responde todas las preguntas'}
            </button>
          </form>
        </>
      ) : (
        <div className="alert alert-success mt-3 text-center" role="alert">
          <div className="d-flex align-items-center justify-content-center gap-2">
            <span>✅</span>
            <div>
              <strong>Encuesta enviada correctamente</strong>
              <div className="mt-1">
                <strong>Lite:</strong> {nombreLiteSeleccionado || '—'} <br />
                <strong>Cédula:</strong> {liteSeleccionado || '—'}
              </div>
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-center mt-3">
            <button className="btn btn-secondary" onClick={() => setFormEnviado(false)}>
              Evaluar otro LITE
            </button>
            <Link to="/CoordiandorPar" className="btn btn-outline-success">
              Ir a evaluar coordinadores pares
            </Link>
          </div>
        </div>
      )}
    </Layout>
  );
}
