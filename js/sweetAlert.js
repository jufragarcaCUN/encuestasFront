// ./js/sweetAlert.js
document.addEventListener('DOMContentLoaded', () => {
  // si guardas el rol en localStorage, lo mostramos; si no, queda “(sin rol)”
  const rol = (localStorage.getItem('rol') || '(sin rol)').toLowerCase();

  Swal.fire({
    title: 'Bienvenido a las evaluaciones de seguimiento del área de operaciones',
    html: `
      <p>Te haremos la siguiente recomendación:</p>
      <p>
        Si inicias sesión con un <b>perfil que no es el tuyo</b>, 
        las encuestas <b>no se generarán</b>. 
        Ten en cuenta tu rol: <b>lite</b>, <b>coordinador</b> o <b>profesor</b>.
      </p>
      <p>Tu rol actual detectado: <b>${rol}</b></p>
    `,
    icon: 'info',
    confirmButtonText: 'Entendido',
    allowOutsideClick: false,
  });
});
