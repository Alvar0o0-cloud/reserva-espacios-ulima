import { createContext, useContext, useState } from 'react';

// Usuarios de demostración. Reemplazar por llamadas a tu API real.
const DEMO_USERS = [
  {
    email: 'camila.rojas@ulima.edu.pe', password: 'Ulima2026',
    nombres: 'Camila Andrea', apellidos: 'Rojas Quispe', codigo: '20221534',
    carrera: 'Ingeniería de Sistemas', ciclo: 'Séptimo', role: 'ESTUDIANTE',
  },
  {
    email: 'jramirez@ulima.edu.pe', password: 'Ulima2026',
    nombres: 'Jorge Luis', apellidos: 'Ramírez Salas', codigo: '',
    carrera: '', ciclo: '', role: 'ENCARGADO',
  },
];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('reservaul:user')); } catch { return null; }
  });

  const login = (email, password) =>
    new Promise((resolve) => {
      setTimeout(() => {
        const found = DEMO_USERS.find((u) => u.email === email.trim().toLowerCase() && u.password === password);
        if (found) {
          
          const safe = { ...found };
          delete safe.password;

          setUser(safe);
          localStorage.setItem('reservaul:user', JSON.stringify(safe));
          resolve({ ok: true, user: safe });
        } else resolve({ ok: false });
      }, 900);
    });

  const logout = () => { setUser(null); localStorage.removeItem('reservaul:user'); };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}


// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

