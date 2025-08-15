// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';

import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import Login from './routes/Login';
import Signup from './routes/Signup';
import Dashboard from './routes/Dashboard';
import DashboardLite from './routes/DashboardLite';
import DashboardCoordinador from './routes/DashboardCoordinador';
import CoordiandorPar from './routes/CoordiandorPar';
import ProtectedRoute from './routes/ProtectedRoute';
import { AuthProvider } from './auth/AuthProvider';

// ✅ Importa CSS y JS de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const router = createBrowserRouter([
  {
  path: '/',
  element:<Navigate to="/login"/>
  //element: (
    //localStorage.getItem('auth') === 'true' 
      //? <Navigate to={localStorage.getItem('dashboardRoute') || '/dashboardLite'} />
      //: <Navigate to="/login" />
  //),
},

  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        path: '/dashboard', // Absoluto
        element: <Dashboard />,
      },
      {
        path: '/dashboardLite', // Absoluto
        element: <DashboardLite />,
      },
      {
        path: '/dashboardCoordinador', // Absoluto
        element: <DashboardCoordinador />,
      },
      {
        path: '/CoordiandorPar', // Absoluto
        element: <CoordiandorPar />,//C:\Users\juan_garnicac\Documents\ProyectosVisual\auth-react\auth-front\src\routes\CoordiandorPar.tsx
      },


    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboardLite" />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
