// 📁 src/Layout/Layout.tsx
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // ← habilita el navbar-toggler sin <script> externo
import React from 'react';

type Props = {
  children: React.ReactNode;
};

export default function Menu({ children }: Props) {
  return (
    <>
      {/* Navbar principal */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4 shadow">
        <div className="container-fluid">
          <span className="navbar-brand fs-4">
            ✨ <span className="fw-bold">Seguimiento y Mejora del Proceso Académico</span>
          </span>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav gap-3">
              <li className="nav-item">
                <NavLink to="/" className="nav-link" end>
                  🔐 Login
                </NavLink>
              </li>
              {/* Ejemplo de otro item:
              <li className="nav-item">
                <NavLink to="/signup" className="nav-link">
                  📝 Registro
                </NavLink>
              </li>
              */}
            </ul>
          </div>
        </div>
      </nav>

      {/* Contenido */}
      <main className="container mt-4">{children}</main>
    </>
  );
}
