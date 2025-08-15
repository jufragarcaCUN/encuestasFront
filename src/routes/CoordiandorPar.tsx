// 📁 src/routes/DashboardLite.tsx
import { useEffect, useState } from 'react';
import Layout from '../Layout/Layout';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';
import { useAuth } from '../auth/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

// Config
const RUTA_BACK = import.meta.env.VITE_RUTA_BACK as string; // esta linea sirve para leer la URL base del backend desde .env de Vite.


// Lista de preguntas de evaluación (sin "OBSERVACIONES")
const preguntasTexto = [
  "Identifica tecnologías que optimizan procesos operativos",
  "Implementa herramientas digitales con enfoque estratégico",
  "Emplea plataformas que agilizan tareas diarias",
  "Evalúa tecnologías antes de su implementación",
  "Integra nuevas herramientas sin afectar la operatividad",
  "Anticipa cambios y riesgos operativos",
  "Se ajusta rápida y eficazmente a nuevas situaciones",
  "Genera soluciones innovadoras ante desafíos imprevistos",
  "Toma decisiones rápidas y fundamentadas bajo presión",
  "Reformula planes y procesos ante circunstancias cambiantes",
  "Comunica ideas con claridad y precisión ejecutiva",
  "Transmite información relevante con oportunidad",
  "Se comunica eficazmente en todos los niveles jerárquicos",
  "Escucha activamente y valora aportes del equipo",
  "Gestiona expectativas mediante comunicación realista",
  "Propone mejoras operativas alineadas a objetivos estratégicos",
  "Detecta oportunidades de innovación en procesos",
  "Lidera iniciativas de optimización continua",
  "Orienta los cambios con perspectiva estratégica",
  "Implementa mejoras sin interrumpir la operación diaria",
  "Actúa con integridad en todas sus gestiones",
  "Gestiona información sensible con responsabilidad",
  "Protege la confidencialidad de datos críticos",
  "Fomenta la transparencia en los procesos del área",
  "Mantiene coherencia entre discurso y acciones",
  "Define objetivos claros y alcanzables",
  "Prioriza tareas con criterio efectivo",
  "Asigna recursos de manera equilibrada",
  "Diseña cronogramas realistas y estructurados",
  "Organiza el trabajo diario con eficiencia",
  "Ofrece retroalimentación clara y respetuosa",
  "Emite observaciones oportunas y pertinentes",
  "Fomenta conversaciones abiertas sobre desempeño",
  "Comparte aprendizajes para beneficio colectivo",
  "Impulsa la mejora colectiva mediante diálogo",
  "Motiva al equipo hacia el cumplimiento de objetivos",
  "Delega funciones con claridad y eficacia",
  "Promueve un ambiente de colaboración",
  "Incentiva la responsabilidad individual y grupal",
  "Establece metas claras y alcanzables para el equipo",
];

interface ServerResponse {
  acceso: boolean;
  mensaje: string;
}

type RespuestasState = { [key: string]: string };

export default function DashboardLite() {
  const { setIsAuthenticated } = useAuth();
  const navigate                                = useNavigate();

  // --- Estados del componente ---
  const [formEnviado,              setFormEnviado]              = useState(false);
  const [cedulaLogin,              setCedulaLogin]              = useState('');
  const [coordinadorSeleccionado,  setCoordinadorSeleccionado]  = useState(''); // Renombrado de liteSeleccionado
  const [nombreCoordinadorSeleccionado,setNombreCoordinadorSeleccionado] = useState(''); // Renombrado de nombreLiteSeleccionado
  const [observacionesGenerales,   setObservacionesGenerales]   = useState('');
  const [respuestas,               setRespuestas]               = useState<RespuestasState>({});
  // Tipo actualizado a cedula_coordinador y nombre_coordinador
  const [coordinadores,            setCoordinadores]            = useState<{ cedula_coordinador: string, nombre_coordinador: string }[]>([]); // Renombrado de lites


  // --- Hooks para la lógica del componente ---
  useEffect(() => {
    // Carga la cédula del usuario desde el almacenamiento local
    const storedCedula = localStorage.getItem('cedula');
    if (storedCedula) {
      setCedulaLogin(storedCedula);
      //console.log('¿Está autenticado?', isAuthenticated);
    }
  }, []);

  useEffect(() => {
    // Inicializa todas las respuestas a "1" cuando se selecciona un Coordinador
    if (coordinadorSeleccionado) { // Renombrado
      const respuestasIniciales: RespuestasState = {};
      preguntasTexto.forEach((_, index) => {
        respuestasIniciales[`p${index + 1}`] = "1";
      });
      setRespuestas(respuestasIniciales);
    }
  }, [coordinadorSeleccionado]); // Renombrado

  useEffect(() => {
    // Carga la lista de Coordinadores evaluables desde el backend
    if (!cedulaLogin) return;
    //console.log(`📤 Enviando cédula al backend: ${cedulaLogin}`);


    fetch(`${RUTA_BACK}/CargaCoordinadores`, { // Esta línea sirve para solicitar la lista de docentes y se relaciona con el backend.  
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cedula: cedulaLogin })
    })
      .then(res => res.json())
      .then(data => {
        //console.log('📥 Respuesta del backend (coordinadores):', data); // Mensaje actualizado
        setCoordinadores(data); // Renombrado
      })
      .catch(err => console.error('❌ Error al cargar coordinadores:', err)); // Mensaje actualizado
  }, [cedulaLogin]);

  // --- Funciones del componente ---
  const logout = () => {
    localStorage.removeItem('auth');
    setIsAuthenticated(false);
    navigate('/');
  };

  const handleChangeRespuesta = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRespuestas(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = preguntasTexto.map((pregunta, index) => ({
      pregunta,
      respuesta: respuestas[`p${index + 1}`]
    }));

    const payload = {
      evaluador: cedulaLogin,
      evaluado: coordinadorSeleccionado, // Renombrado
      respuestas: data,
      observaciones: observacionesGenerales
    };

    //console.log("📤 Enviando al backend:", payload);

    try {
      const res = await fetch(`${RUTA_BACK}/recibeEncuestasCoordinadorACoordinador`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result: ServerResponse = await res.json();
      if (result.acceso) {
        // Busca en la lista de coordinadores
        const coordinador = coordinadores.find(l => l.cedula_coordinador === coordinadorSeleccionado); // Renombrado
        if (coordinador) setNombreCoordinadorSeleccionado(coordinador.nombre_coordinador); // Renombrado

        // Filtra la lista de coordinadores
        setCoordinadores(prev => prev.filter(l => l.cedula_coordinador !== coordinadorSeleccionado)); // Renombrado
        setCoordinadorSeleccionado(''); // Renombrado
        setRespuestas({});
        setObservacionesGenerales('');
        setFormEnviado(true);
      } else {
        alert('Error al enviar encuesta');
      }
    } catch (err) {
      console.error('❌ Error al enviar encuesta:', err);
      alert('Error al enviar encuesta');
    }
  };

  const formularioCompleto = () => {
    return (
      coordinadorSeleccionado && // Renombrado
      preguntasTexto.every((_, index) => respuestas[`p${index + 1}`])
    );
  };

  return (
    <Layout>
      <Link to="/DashboardCoordinador">
          <button className="btn btn-info">
            Evaluar Lites
          </button>
        </Link>
      {!formEnviado && (
        <>
          <select
            className="form-select mb-3"
            value={coordinadorSeleccionado} // Renombrado
            onChange={(e) => {
              const cedula = e.target.value;
              setCoordinadorSeleccionado(cedula); // Renombrado
              // Busca en la lista de coordinadores
              const coordinador = coordinadores.find(c => c.cedula_coordinador === cedula); // Renombrado
              setNombreCoordinadorSeleccionado(coordinador ? coordinador.nombre_coordinador : ''); // Renombrado
            }}
          >
            <option value="">Seleccione un Coordinador</option> {/* Texto actualizado */}
            {coordinadores.map(coordinador => ( // Renombrado
              <option key={coordinador.cedula_coordinador} value={coordinador.cedula_coordinador}>
                {`${coordinador.nombre_coordinador} (${coordinador.cedula_coordinador})`}
              </option>
            ))}
          </select>

          <form onSubmit={handleSubmit}>
            {preguntasTexto.map((texto, index) => (
              <div key={index} className="mb-4">
                <label className="form-label fw-bold">{texto}</label>
                <select
                  name={`p${index + 1}`}
                  className="form-select"
                  value={respuestas[`p${index + 1}`]}
                  onChange={handleChangeRespuesta}
                >
                  <option value="1">No cumple con los criterios mínimos. Hay falta de preparación o compromiso.</option>
                  <option value="2">Desempeño insuficiente. Requiere mejora significativa en varios aspectos</option>
                  <option value="3">Cumple parcialmente con lo esperado. Hay áreas importantes por mejorar.</option>
                  <option value="4">Cumple adecuadamente. Presenta un desempeño sólido y responsable.</option>
                  <option value="5">Supera las expectativas. Demuestra preparación, claridad y buena pedagogía.</option>
                  <option value="6">Desempeño excepcional. Inspira, motiva y aplica buenas prácticas continuamente.</option>
                </select>
              </div>
            ))}

            <label className="form-label fw-bold">Observaciones</label>
            <textarea
              placeholder="Escriba aquí sus observaciones generales"
              className="form-control mb-3"
              value={observacionesGenerales}
              onChange={(e) => setObservacionesGenerales(e.target.value)}
            />

            <button
              className="btn btn-primary w-100"
              disabled={!formularioCompleto()}
            >
              {formularioCompleto() ? 'Enviar encuesta' : 'Por favor, responde todas las preguntas'}
            </button>
          </form>
        </>
      )}

      {formEnviado && (
        <div className="alert alert-success mt-3 text-center">
          <div className="card shadow-sm border-0 mt-3">
            <div className="card-body">
              <div className="alert alert-primary d-flex align-items-center mb-0" role="alert">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="bi flex-shrink-0 me-2"
                  viewBox="0 0 16 16"
                  role="img"
                  width="24"
                  height="24"
                  fill="currentColor"
                  aria-label="Info:"
                >
                  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                  <path d="M8.93 6.588a.5.5 0 1 1-.858.514L6.002 4.93a.5.5 0 1 1 .832-.554l1.434 2.212.662-.999a.5.5 0 1 1 .832.554l-1.832 2.77zM8 12a.905.905 0 1 1 0-1.81.905.905 0 0 1 0 1.81z" />
                </svg>

                <div>
                  ✅ Encuesta enviada correctamente <br />
                  <strong>Coordinador:</strong> {nombreCoordinadorSeleccionado} <br />
                  <strong>Cédula:</strong> {coordinadorSeleccionado}
                </div>
              </div>
            </div>
          </div>

          <button
            className="btn btn-secondary mt-3"
            onClick={() => setFormEnviado(false)}
          >
            Evaluar otro coordinador
          </button>
        </div>
      )}
      <Link to="/DashboardCoordinador">
          <button className="btn btn-info">
            Evaluar Lites
          </button>
        </Link>
      <div className="text-center mt-4">
        <div className="d-flex align-items-center justify-content-center gap-2">
            <span>✅</span>
            <div>
              <strong>Encuesta enviada correctamente</strong>
              <div className="mt-1">
                <strong>Lite:</strong> {cedulaLogin} <br />
        
              </div>
            </div>
          </div>
        <p className="fw-bold">Cédula de sesión: {cedulaLogin}</p>
        <button className="btn btn-outline-danger" onClick={logout}>
          🔓 Cerrar sesión
        </button>
      </div>

      {/* El botón para evaluar coordinadores (anteriormente "Evaluar Lites") */}
      <div className="text-center mt-4">
        
      </div>
    </Layout>
  );
}