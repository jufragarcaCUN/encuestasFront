// ✅ src/componentes/Modal.tsx — Bootstrap + responsive
import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';
import { useAuth } from '../auth/AuthProvider';

const RUTA_BACK = import.meta.env.VITE_RUTA_BACK as string; // esta linea sirve para leer la URL base del backend desde .env de Vite.

// 🧾 Lista original (algunas venían como ["texto"]), la aplanamos abajo
const preguntasTexto = [
  ["Implementa herramientas tecnológicas que agilizan el trabajo diario"],
  ["Emplea herramientas digitales para alcanzar los objetivos del área"],
  ["Las herramientas digitales que utiliza son duraderas y relevantes a largo plazo"],
  ["Las herramientas tecnológicas implementadas mejoran la calidad de los resultados"],
  ["Incorpora herramientas tecnológicas alineadas al cumplimiento de la estrategia institucional"],
  ["Reacciona de manera efectiva ante situaciones imprevistas"],
  ["Anticipa posibles problemas antes de que ocurran"],
  ["Ajusta los planes del equipo de forma proactiva cuando es necesario"],
  ["Reacciona a las incidencias que afectan la operación sin comprometer la calidad de los resultados"],
  ["Previene la repetición de incidentes aplicando medidas aprendidas de dificultades pasadas"],
  ["Comunica claramente los objetivos y prioridades del equipo"],
  ["Socializa información relevante para que los líderes gestionen los procesos de manera informada"],
  ["Transmite con claridad los cambios que afectan la gestión de los procesos del área"],
  ["Maneja prudentemente la información sensible o confidencial"],
  ["Se comunica estratégicamente para facilitar a los líderes el cumplimiento de los objetivos organizacionales"],
  ["Proporciona expectativas claras sobre los resultados del cumplimiento de las metas"],
  ["Ajusta las prioridades cuando es necesario atender cambios o imprevistos"],
  ["Su coordinación contribuye al cumplimiento y la puntualidad de los resultados del área"],
  ["Mi coordinador define objetivos claros y alineados con la estrategia de la organización"],
  ["Propone cambios en la operación realistas y consecuentes con las capacidades del equipo"],
  ["Mi coordinador actúa de manera coherente con los valores de la institución"],
  ["Mantiene la confidencialidad sobre información académica, financiera o personal"],
  ["Nunca comparte datos personales o estratégicos sin autorización"],
  ["Justifica sus decisiones con fundamentos estratégicos e institucionales"],
  ["Respeta los límites de su autoridad y toma decisiones pertinentes dentro del alcance de su rol"],
  ["Mi coordinador define objetivo claros y alineados con la estrategia de la organización_"],
  ["Elabora cronogramas realistas para cumplir con nuestras responsabilidades"],
  ["Nos proporciona lineamientos claros sobre cómo cumplir con nuestras metas"],
  ["Ajusta la planificación cuando surgen cambios o imprevistos"],
  ["Su planificación contribuye a una operación fluida y sin interrupciones"],
  ["Acepta comentarios sin responder con acciones personales"],
  ["Señala aspectos de mejora de forma tranquila y respetuosa"],
  ["Crea un ambiente donde es posible hablar con franqueza sobre el desempeño"],
  ["Da indicaciones al equipo que promueven el desarrollo y respuesta a desafíos"],
  ["Sus comentarios muestran oportunidades de mejora para el crecimiento de los líderes"],
  ["Delega tareas indicando actividades y resultados esperados"],
  ["Promueve la responsabilidad individual y grupal"],
  ["Establece objetivos y expectativas alineadas con la estrategia de la organización"],
  ["Reconoce el esfuerzo y la calidad de los resultados realizados por el equipo"],
  ["Motiva al equipo para que se mantenga enfocado en el cumplimiento de objetivos"],

];

// 📦 Props
interface ModalProps {
  abierto: boolean;
  cerrar: () => void;
}

// 🧠 Estado
type RespuestasState = { [key: string]: string };

export default function Modal({ abierto, cerrar }: ModalProps) {
  const { isAuthenticated } = useAuth();

  // Aplana por si algún ítem viene como ["texto"]
  const preguntas: string[] = preguntasTexto.map((p: any) =>
    Array.isArray(p) ? p[0] : p
  );

  const [cedulaLogin, setCedulaLogin] = useState('');
  const [respuestas, setRespuestas] = useState<RespuestasState>({});
  const [observaciones, setObservaciones] = useState('');
  const [formEnviado, setFormEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // 🔐 Cédula desde localStorage
  useEffect(() => {
    const cedula = localStorage.getItem('cedula');
    if (cedula) setCedulaLogin(cedula);
  }, []);

  // ✅ Valor inicial "1" para todas
  useEffect(() => {
    const inicial: RespuestasState = {};
    preguntas.forEach((_, i) => (inicial[`p${i + 1}`] = '1'));
    setRespuestas(inicial);
  }, [preguntas.length]);

  if (!abierto || !isAuthenticated) return null;

  // 🔁 Cambiar respuesta
  const handleChangeRespuesta = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRespuestas(prev => ({ ...prev, [name]: value }));
  };

  // ✅ Completo si todas tienen valor
  const formularioCompleto = () =>
    preguntas.every((_, i) => !!respuestas[`p${i + 1}`]);

  // 🚀 Enviar
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formularioCompleto()) return;

    const data = preguntas.map((pregunta, i) => ({
      pregunta,
      respuesta: respuestas[`p${i + 1}`] || ''
    }));

    const payload = {
      evaluador: cedulaLogin,
      respuestas: data,
      observaciones
    };

    try {
      setEnviando(true);
      const res = await fetch(`${RUTA_BACK}/recibeEncuestasLiteAcoordinador`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      if (result.acceso) setFormEnviado(true);
    } catch (err) {
      //console.error('❌ Error al enviar evaluación:', err);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      {/* Modal Bootstrap visible (controlado por estado) */}
      <div
        className="modal fade show"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitulo"
        style={{ display: 'block' }}
      >
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-xl modal-fullscreen-sm-down">
          <div className="modal-content shadow">
            <div className="modal-header">
              <h5 className="modal-title" id="modalTitulo">
                Evaluación al Coordinador (Lite)
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Cerrar"
                onClick={cerrar}
              />
            </div>

            <div className="modal-body">
              {!formEnviado ? (
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <div className="small text-muted">
                      <strong>Evaluador:</strong> {cedulaLogin || '—'}
                    </div>
                  </div>

                  {/* Preguntas */}
                  <div className="row g-3">
                    {preguntas.map((texto, i) => {
                      const id = `pregunta_${i + 1}`;
                      return (
                        <div className="col-12" key={id}>
                          <label htmlFor={id} className="form-label fw-semibold">
                            {i + 1}. {texto}
                          </label>
                          <select
                            id={id}
                            name={`p${i + 1}`}
                            className="form-select"
                            value={respuestas[`p${i + 1}`] || ''}
                            onChange={handleChangeRespuesta}
                            required
                          >
                            <option value="1">No cumple con los criterios mínimos. Hay falta de preparación o compromiso.</option>
                            <option value="2">Desempeño insuficiente. Requiere mejora significativa en varios aspectos.</option>
                            <option value="3">Cumple parcialmente con lo esperado. Hay áreas importantes por mejorar.</option>
                            <option value="4">Cumple adecuadamente. Presenta un desempeño sólido y responsable.</option>
                            <option value="5">Supera las expectativas. Demuestra preparación, claridad y buena pedagogía.</option>
                            <option value="6">Desempeño excepcional. Inspira, motiva y aplica buenas prácticas continuamente.</option>
                          </select>
                          <div className="form-text">
                            Pregunta {i + 1} de {preguntas.length}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Observaciones */}
                  <div className="mt-4">
                    <label htmlFor="obs" className="form-label fw-semibold">
                      Observaciones generales
                    </label>
                    <textarea
                      id="obs"
                      className="form-control"
                      rows={3}
                      placeholder="Escribe observaciones opcionales…"
                      value={observaciones}
                      onChange={(e) => setObservaciones(e.target.value)}
                    />
                  </div>

                  {/* Acciones */}
                  <div className="d-flex gap-2 justify-content-end mt-4">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={cerrar}
                    >
                      Cerrar
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={!formularioCompleto() || enviando}
                    >
                      {enviando ? 'Enviando…' : 'Enviar evaluación'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="alert alert-success" role="alert">
                  <div className="d-flex align-items-center gap-2">
                    <span>✅</span>
                    <div>
                      <strong>Evaluación enviada correctamente.</strong>
                      <div className="small text-muted mt-1">
                        Evaluador: {cedulaLogin}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex gap-2 justify-content-end mt-4">
                    <button
                      className="btn btn-secondary"
                      onClick={() => setFormEnviado(false)}
                    >
                      Evaluar de nuevo
                    </button>
                    <button className="btn btn-outline-secondary" onClick={cerrar}>
                      Cerrar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop de Bootstrap */}
      <div className="modal-backdrop fade show" onClick={cerrar}></div>
    </>
  );
}
