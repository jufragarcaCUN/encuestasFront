// ✅ src/routes/Signup.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';
import Layout from '../Layout/Layout';

export default function Signup() {
  const [nombre, setNombre] = useState('');
  const [cedula, setCedula] = useState('');
  const [correo, setCorreo] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('✅ Registro exitoso');
    navigate('/');
  };

  return (
    <Layout>
      <div className="vh-100 d-flex justify-content-center align-items-center bg-light">
        <div className="card p-4 shadow fade-in" style={{ width: '100%', maxWidth: '420px' }}>
          <h2 className="text-center mb-4 text-success">📝 Registro</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label">👤 Nombre completo</label>
              <input
                type="text"
                className="form-control"
                id="nombre"
                placeholder="Ingresa tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="cedula" className="form-label">📇 Cédula</label>
              <input
                type="text"
                className="form-control"
                id="cedula"
                placeholder="Ingresa tu cédula"
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="correo" className="form-label">📧 Correo electrónico</label>
              <input
                type="email"
                className="form-control"
                id="correo"
                placeholder="Ingresa tu correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-success w-100 mt-2">
              Registrarse
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
