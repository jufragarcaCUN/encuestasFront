// esta linea sirve para: importar hooks useState y useEffect desde React
import { useState, useEffect } from 'react';
// esta linea sirve para: importar el hook useNavigate para navegación programática
import { useNavigate } from 'react-router-dom';
// esta linea sirve para: importar el contexto de autenticación personalizado
import { useAuth } from '../auth/AuthProvider';
// esta linea sirve para: cargar estilos CSS de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
// esta linea sirve para: cargar el bundle JS de Bootstrap (tabs, modals, etc.)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// esta linea sirve para: cargar estilos CSS propios de la app
import '../App.css';
// esta linea sirve para: importar el componente Layout que envuelve la página
import Layout from '../Layout/Layout';
// esta linea sirve para: importar SweetAlert2 para mostrar modales informativos
import Swal from 'sweetalert2';

// esta linea sirve para: exportar el componente de Login como default
export default function Login() {
  // esta linea sirve para: estado para el campo de cédula
  const [cedula, setCedula] = useState('');
  // esta linea sirve para: estado para el campo de contraseña
  const [contrasena, setContrasena] = useState('');

  // esta linea sirve para: obtener setter de autenticación desde el contexto
  const { setIsAuthenticated } = useAuth();
  // esta linea sirve para: obtener la función navigate para redirigir rutas
  const navigate = useNavigate();

  // esta linea sirve para: estado del mensaje de submit (éxito o error)
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  // esta linea sirve para: flag para marcar si el submit fue exitoso
  const [isSuccess, setIsSuccess] = useState(false);

  // esta linea sirve para: estado que define el rol activo en la interfaz de login
  const [activeRole, setActiveRole] = useState<'profesor' | 'lite' | 'coordinador'>('profesor');

  // esta linea sirve para: leer la URL base del backend desde variables de entorno de Vite
  const RUTA_BACK = import.meta.env.VITE_RUTA_BACK;

  // esta linea sirve para: mostrar un modal de bienvenida al montar el componente
  useEffect(() => {
    // esta linea sirve para: invocar SweetAlert2 con el contenido de bienvenida
    Swal.fire({
      // esta linea sirve para: título del modal de bienvenida
      title: 'Bienvenido a las evaluaciones de seguimiento del área de operaciones',
      // esta linea sirve para: contenido HTML del modal en una sola línea
      html: `<p><b>Recomendación:</b></p><p>Si inicias sesión con un <b>perfil que no es el tuyo</b>, las encuestas <b>no se generarán</b>.</p><p>Verifica tu rol: <b>Lite</b>, <b>Coordinador</b> o <b>Profesor</b>.</p>`,
      // esta linea sirve para: icono informativo del modal
      icon: 'info',
      // esta linea sirve para: texto del botón de confirmación
      confirmButtonText: 'Entendido',
      // esta linea sirve para: impedir cerrar el modal haciendo clic fuera
      allowOutsideClick: false
    });
    // esta linea sirve para: no volver a ejecutar el efecto (solo una vez al montar)
  }, []);

  // esta linea sirve para: manejar el envío del formulario de login
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // esta linea sirve para: prevenir el comportamiento por defecto del form
    e.preventDefault();
    // esta linea sirve para: limpiar mensajes previos de envío
    setSubmitMessage(null);

    // esta linea sirve para: definir el mapeo de endpoints y rutas de dashboard por rol
    const endpointsPorRol: Record<typeof activeRole, { path: string; route: string }> = {
      // esta linea sirve para: endpoint y dashboard cuando el rol activo es profesor
      profesor: { path: '/login', route: '/dashboard' },
      // esta linea sirve para: endpoint y dashboard cuando el rol activo es lite
      lite: { path: '/login', route: '/dashboardLite' },
      // esta linea sirve para: endpoint y dashboard cuando el rol activo es coordinador
      coordinador: { path: '/Login', route: '/DashboardCoordinador' }
    };

    // esta linea sirve para: extraer path y route del rol activo
    const { path, route } = endpointsPorRol[activeRole];
    // esta linea sirve para: construir el endpoint absoluto hacia el backend
    const endpoint = `${RUTA_BACK}${path}`;
    // esta linea sirve para: guardar la ruta del dashboard según rol
    const dashboardRoute = route;

    try {
      // esta linea sirve para: enviar petición POST al backend con credenciales
      const response = await fetch(endpoint, {
        // esta linea sirve para: especificar método HTTP POST
        method: 'POST',
        // esta linea sirve para: indicar que el cuerpo se envía como JSON
        headers: { 'Content-Type': 'application/json' },
        // esta linea sirve para: serializar cédula y contraseña en el body
        body: JSON.stringify({ cedula, contrasena })
      });

      // esta linea sirve para: parsear la respuesta del backend a objeto JS
      const data = await response.json();

      // esta linea sirve para: verificar éxito HTTP y bandera de acceso en la respuesta
      if (response.ok && data.acceso) {
        // esta linea sirve para: obtener el rol esperado según la pestaña activa
        const rolEsperado = {
          profesor: 'DOCENTE',
          lite: 'LITE',
          coordinador: 'COORDINADOR'
        }[activeRole];

        // esta linea sirve para: comparar el rol devuelto por backend con el esperado
        if (data.rol === rolEsperado) {
          // esta linea sirve para: persistir cédula en localStorage
          localStorage.setItem('cedula', cedula);
          // esta linea sirve para: marcar autenticación en localStorage
          localStorage.setItem('auth', 'true');
          // esta linea sirve para: actualizar contexto a autenticado
          setIsAuthenticated(true);
          // esta linea sirve para: redirigir al dashboard correspondiente
          navigate(dashboardRoute);
        } else {
          // esta linea sirve para: advertir rol incorrecto y redirigir a error
          console.warn('⚠️ Rol incorrecto → Redirigiendo a /errorlogin');
          // esta linea sirve para: asegurar estado de no autenticado en contexto
          setIsAuthenticated(false);
          // esta linea sirve para: redirigir a pantalla de error de login
          navigate('/errorlogin');
        }
      } else {
        // esta linea sirve para: manejar caso de credenciales inválidas u otro fallo
        console.error('❌ Login fallido:', data.mensaje || 'Credenciales incorrectas');
        // esta linea sirve para: mostrar mensaje de error en la UI
        setSubmitMessage(data.mensaje || 'Credenciales incorrectas');
        // esta linea sirve para: marcar el mensaje como error (no éxito)
        setIsSuccess(false);
        // esta linea sirve para: reflejar en contexto que no está autenticado
        setIsAuthenticated(false);
      }
    } catch (error: unknown) {
      // esta linea sirve para: registrar errores de red o excepciones en el fetch
      console.error('🚨 Error en la conexión o petición:', error);
      // esta linea sirve para: mostrar mensaje de error amigable en la UI
      setSubmitMessage(
        `Ocurrió un error: ${error instanceof Error ? error.message : 'No se pudo conectar con el servidor.'}`
      );
      // esta linea sirve para: marcar el estado como error
      setIsSuccess(false);
    } finally {
      // esta linea sirve para: limpiar el mensaje mostrado después de 5 segundos
      setTimeout(() => setSubmitMessage(null), 5000);
    }
  };

  // esta linea sirve para: definir función que renderiza el formulario según rol
  const renderForm = (titulo: string, descripcion: string, idPrefix: string) => (
    // esta linea sirve para: contenedor que centra vertical y horizontalmente el card
    <div className="vh-100 d-flex justify-content-center align-items-center bg-light">
      {/* esta linea sirve para: contenedor responsive que centra horizontalmente */}
      <div className="container d-flex justify-content-center">
        {/* esta linea sirve para: tarjeta con padding, sombra y ancho máximo */}
        <div className="card p-4 shadow fade-in" style={{ width: '100%', maxWidth: '420px' }}>
          {/* esta linea sirve para: título del formulario */}
          <h2 className="titulo-rol">{titulo}</h2>
          {/* esta linea sirve para: descripción bajo el título */}
          <p className="text-center">{descripcion}</p>

          {/* esta linea sirve para: mostrar alerta de éxito o error si hay mensaje */}
          {submitMessage && (
            // esta linea sirve para: alerta bootstrap con variante según isSuccess
            <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'} mb-4`} role="alert">
              {/* esta linea sirve para: texto del mensaje de envío */}
              {submitMessage}
            </div>
          )}

          {/* esta linea sirve para: formulario de login que usa handleSubmit */}
          <form onSubmit={handleSubmit}>
            {/* esta linea sirve para: grupo del campo de cédula */}
            <div className="mb-3">
              {/* esta linea sirve para: etiqueta del input de cédula */}
              <label htmlFor={`cedula-${idPrefix}`} className="form-label">📇 Cédula</label>
              {/* esta linea sirve para: input controlado para escribir la cédula */}
              <input type="text" className="form-control" id={`cedula-${idPrefix}`} placeholder="Ingresa tu cédula" value={cedula} onChange={(e) => setCedula(e.target.value)} required />
            </div>

            {/* esta linea sirve para: grupo del campo de contraseña */}
            <div className="mb-3">
              {/* esta linea sirve para: etiqueta del input de contraseña */}
              <label htmlFor={`contrasena-${idPrefix}`} className="form-label">🔒 Contraseña</label>
              {/* esta linea sirve para: input controlado para escribir la contraseña */}
              <input type="password" className="form-control" id={`contrasena-${idPrefix}`} placeholder="Ingresa tu contraseña" value={contrasena} onChange={(e) => setContrasena(e.target.value)} required />
            </div>

            {/* esta linea sirve para: botón de envío del formulario */}
            <button type="submit" className="btn btn-primary w-100 mt-2">Iniciar sesión</button>
          </form>
        </div>
      </div>
    </div>
  );

  // esta linea sirve para: renderizar la interfaz completa con tabs por rol
  return (
    // esta linea sirve para: envolver el contenido en el layout general
    <Layout>
      {/* esta linea sirve para: barra de tabs para seleccionar el rol */}
      <ul className="nav nav-tabs" id="loginTabs" role="tablist">
        {/* esta linea sirve para: ítem del tab de Profesor */}
        <li className="nav-item" role="presentation">
          {/* esta linea sirve para: botón que activa el tab de Profesor y setea el rol */}
          <button className="nav-link active" id="profe-tab" data-bs-toggle="tab" data-bs-target="#profe" type="button" role="tab" onClick={() => setActiveRole('profesor')}>
            {/* esta linea sirve para: texto del botón del tab Profesor */}
            Profesor
          </button>
        </li>
        {/* esta linea sirve para: ítem del tab de Lite */}
        <li className="nav-item" role="presentation">
          {/* esta linea sirve para: botón que activa el tab de Lite y setea el rol */}
          <button className="nav-link" id="lite-tab" data-bs-toggle="tab" data-bs-target="#lite" type="button" role="tab" onClick={() => setActiveRole('lite')}>
            {/* esta linea sirve para: texto del botón del tab Lite */}
            Lite
          </button>
        </li>
        {/* esta linea sirve para: ítem del tab de Coordinador */}
        <li className="nav-item" role="presentation">
          {/* esta linea sirve para: botón que activa el tab de Coordinador y setea el rol */}
          <button className="nav-link" id="coord-tab" data-bs-toggle="tab" data-bs-target="#coord" type="button" role="tab" onClick={() => setActiveRole('coordinador')}>
            {/* esta linea sirve para: texto del botón del tab Coordinador */}
            Coordinador
          </button>
        </li>
      </ul>

      {/* esta linea sirve para: contenedor de paneles de contenido por cada tab */}
      <div className="tab-content mt-3" id="loginTabsContent">
        {/* esta linea sirve para: panel del tab Profesor (activo por defecto) */}
        <div className="tab-pane fade show active" id="profe" role="tabpanel">
          {/* esta linea sirve para: subtítulo del panel Profesor */}
          <h5 className="titulo-rol text-center">¿Eres profesor?</h5>
          {/* esta linea sirve para: renderizar el formulario del rol Profesor */}
          {renderForm('🔐 ¿Eres profesor? - Profesor', 'Evaluación por profesor', 'profe')}
        </div>

        {/* esta linea sirve para: panel del tab Lite */}
        <div className="tab-pane fade" id="lite" role="tabpanel">
          {/* esta linea sirve para: subtítulo del panel Lite */}
          <h5 className="titulo-rol text-center">¿Eres lite?</h5>
          {/* esta linea sirve para: renderizar el formulario del rol Lite */}
          {renderForm('🔐 Inicio de sesión - ¿Eres lite?', 'Evaluación por Lite', 'lite')}
        </div>

        {/* esta linea sirve para: panel del tab Coordinador */}
        <div className="tab-pane fade" id="coord" role="tabpanel">
          {/* esta linea sirve para: subtítulo del panel Coordinador */}
          <h5 className="titulo-rol text-center">¿Eres coordinador?</h5>
          {/* esta linea sirve para: renderizar el formulario del rol Coordinador */}
          {renderForm('🔐 Inicio de sesión - ¿Eres Coordinador?', 'Evaluación por Coordinador', 'coord')}
        </div>
      </div>
    </Layout>
  );
}
