// src/routes/ProtectedRoute.tsx

/*
🛡️ PROTECTEDROUTE – BLOQUEA ACCESO A RUTAS SI NO HAY LOGIN

- useAuth()                → Se importa desde AuthProvider.tsx
                          → Permite acceder al estado global isAuthenticated

- isAuthenticated         → Se usa para decidir si el usuario puede ver la ruta
                          → Si es true → muestra la ruta protegida
                          → Si es false → redirige a "/" (login)

- <Outlet />              → Componente de React Router que renderiza las rutas hijas
                          → Solo se muestra si isAuthenticated es true

- <Navigate to="/" />     → Redirección automática al login si no hay sesión iniciada
*/

import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Outlet /> : <Navigate to="/" />;
}
