import { Outlet, Route } from "react-router-dom";
import { EspaciosProvider } from "./contexto/EspaciosProvider.jsx";
import LayoutCatalogo from "./componentes/LayoutCatalogo.jsx";
import CatalogoPublico from "./paginas/CatalogoPublico.jsx";
import FichaEspacio from "./paginas/FichaEspacio.jsx";
import ListadoEspacios from "./paginas/ListadoEspacios.jsx";
import FormularioEspacio from "./paginas/FormularioEspacio.jsx";
import EquipamientoEspacio from "./paginas/EquipamientoEspacio.jsx";
import HorarioEspacio from "./paginas/HorarioEspacio.jsx";
import "./catalogo.css";

// Rutas de HU-2. Se insertan dentro del <Routes> de App.jsx así: {rutasCatalogo}
// La protección por rol (solo encargado en /encargado/...) la aporta HU-1.
// Si otras historias necesitan los espacios, EspaciosProvider puede subir a main.jsx.
export const rutasCatalogo = (
  <Route
    element={
      <EspaciosProvider>
        <Outlet />
      </EspaciosProvider>
    }
  >
    <Route element={<LayoutCatalogo rol="visitante" seccionActiva="Espacios" />}>
      <Route path="/espacios" element={<CatalogoPublico />} />
    </Route>

    <Route element={<LayoutCatalogo rol="estudiante" nombre="Camila Rojas" seccionActiva="Buscar espacios" />}>
      <Route path="/espacios/:id" element={<FichaEspacio />} />
    </Route>

    <Route element={<LayoutCatalogo rol="encargado" nombre="Jorge Ramírez" seccionActiva="Espacios" />}>
      <Route path="/encargado/espacios" element={<ListadoEspacios />} />
      <Route path="/encargado/espacios/nuevo" element={<FormularioEspacio />} />
      <Route path="/encargado/espacios/:id/editar" element={<FormularioEspacio />} />
      <Route path="/encargado/espacios/:id/equipamiento" element={<EquipamientoEspacio />} />
      <Route path="/encargado/espacios/:id/horario" element={<HorarioEspacio />} />
    </Route>
  </Route>
);
