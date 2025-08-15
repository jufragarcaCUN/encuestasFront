// 👉 Importamos funciones necesarias de React
import { createContext, useState, useContext, useEffect } from 'react';
// 👉 Importamos el tipo ReactNode (necesario para TypeScript)
import type { ReactNode } from 'react';

// 👉 Esta interfaz define las funciones y valores que ofrecerá nuestro contexto de autenticación
// 🔁 Este contexto será consumido desde otros archivos como Login.tsx y ProtectedRoute.tsx
interface AuthContextType {
  isAuthenticated: boolean;                      // ✅ Si el usuario está logueado (se usa en ProtectedRoute.tsx)
  setIsAuthenticated: (value: boolean) => void;  // ✅ Función para actualizar el estado (se usa en Login.tsx)
  login: () => void;                             // ✅ Función para iniciar sesión manualmente (se usa en Login.tsx)
  logout: () => void;                            // ✅ Función para cerrar sesión (se puede usar desde cualquier dashboard)
}

// 👉 Creamos el contexto con los datos definidos arriba
// 🔁 Este contexto será usado por otros componentes que invoquen `useAuth()`
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 👉 Esta interfaz define qué props recibe el AuthProvider (en este caso, los hijos)
interface AuthProviderProps {
  children: ReactNode; // ✅ Representa a todos los componentes que estarán "protegidos" por el login
}

// 👉 Este componente va en main.tsx (envuelve la aplicación desde la raíz)
// ⚙️ Su trabajo es guardar y compartir el estado de autenticación para toda la app
export function AuthProvider({ children }: AuthProviderProps) {
  // ✅ Estado que define si el usuario está autenticado (true) o no (false)
  //const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('auth') === 'true';
  });
  useEffect(() => {
    // ✅ Revisa si hay autenticación guardada en el navegador (localStorage)
    const storedAuth = localStorage.getItem('auth');

    if (storedAuth === 'true') {
      setIsAuthenticated(true); // ✅ Esta línea evita que el usuario salga de la aplicación al recargar la página
    }

    // 🧠 Lógica relacionada:
    // - Login.tsx → guarda "auth" en localStorage al hacer login exitoso
    // - ProtectedRoute.tsx → revisa isAuthenticated para permitir o bloquear acceso

  }, []); // ✅ Solo se ejecuta una vez al montar la app

  // 👉 Función para login manual (por ejemplo, desde Login.tsx)
  const login = () => {
    localStorage.setItem('auth', 'true'); // ✅ Guarda el estado en navegador
    setIsAuthenticated(true);             // ✅ Actualiza el estado para permitir acceso a rutas protegidas
  };

  // 👉 Función para logout (cerrar sesión, se puede llamar desde cualquier componente)
  const logout = () => {
    localStorage.removeItem('auth'); // ✅ Borra el valor de autenticación
    setIsAuthenticated(false);       // ✅ Actualiza el estado, bloqueando acceso a rutas protegidas
  };

  // 👉 Aquí "ofrecemos" todas las funciones y valores a los componentes hijos
  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, login, logout }}>
      {children} 
      {/* ✅ Los hijos pueden ser Login.tsx, ProtectedRoute.tsx, Dashboard.tsx, etc. */}
    </AuthContext.Provider>
  );
}

// 👉 Esta función permite a otros archivos acceder a isAuthenticated, login y logout fácilmente
export function useAuth() {
  const context = useContext(AuthContext); // ✅ Revisa si estamos dentro del AuthProvider

  // 🚨 Si alguien usa este hook fuera del AuthProvider, lanza un error
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  
  return context; // ✅ Devuelve todo: isAuthenticated, login, logout, setIsAuthenticated
}

/*
🔐 RESUMEN DE FUNCIONES Y ESTADO DE AUTENTICACIÓN

- isAuthenticated
    → Usada en ProtectedRoute.tsx para proteger rutas
    → También en Layouts o botones de logout para mostrar u ocultar contenido

- setIsAuthenticated(true)
    → Usada en Login.tsx cuando la respuesta del backend es "acceso: true"

- localStorage.getItem('auth')
    → Revisa si el usuario ya estaba autenticado antes de recargar la página

- login() / logout()
    → Funciones globales que puedes usar desde cualquier componente (como botones de cerrar sesión)

📍 LÓGICA COMPLETA:

1. El usuario hace login desde Login.tsx
2. Si es exitoso, se guarda localStorage.setItem('auth', 'true')
3. Al recargar, useEffect lee ese valor y activa setIsAuthenticated(true)
4. ProtectedRoute permite acceder a /dashboard si isAuthenticated es true
5. Si se hace logout, se borra localStorage y se bloquea el acceso
*/
