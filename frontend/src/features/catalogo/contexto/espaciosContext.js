import { createContext } from "react";

// Se define aparte del Provider para que Vite pueda recargar los componentes en caliente.
export const EspaciosContext = createContext(null);
