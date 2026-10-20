import { useContext } from "react";
import { EspaciosContext } from "./espaciosContext.js";

export function useEspacios() {
  const contexto = useContext(EspaciosContext);
  if (!contexto) {
    throw new Error("useEspacios debe usarse dentro de <EspaciosProvider>.");
  }
  return contexto;
}
