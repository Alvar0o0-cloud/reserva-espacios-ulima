import { Outlet, Route } from "react-router-dom";
import { EspaciosProvider } from "./contexto/EspaciosProvider.jsx";
import LayoutCatalogo from "./componentes/LayoutCatalogo.jsx";
import RutaProtegida from "../../components/RutaProtegida.jsx";
import CatalogoPublico from "./paginas/CatalogoPublico.jsx";
import FichaEspacio from "./paginas/FichaEspacio.jsx";
import ListadoEspacios from "./paginas/ListadoEspacios.jsx";
import FormularioEspacio from "./paginas/FormularioEspacio.jsx";
import EquipamientoEspacio from "./paginas/EquipamientoEspacio.jsx";
import HorarioEspacio from "./paginas/HorarioEspacio.jsx";
import "./catalogo.css";

// Rutas de HU-2. Se insertan dentro del <Route element={<Contenedor />}> de App.jsx.
// El catálogo y la ficha son públicos; la gestión es solo para el encargado.
export const rutasCatalogo = (
  <Route
    element={
      <EspaciosProvider>
        <Outlet />
      </EspaciosProvider>
    }
  >
    <Route element={<LayoutCatalogo />}>
      <Route path="/espacios" element={<CatalogoPublico />} />
      <Route path="/espacios/:id" element={<FichaEspacio />} />

      <Route element={<RutaProtegida roles={["ENCARGADO"]} />}>
        <Route path="/encargado/espacios" element={<ListadoEspacios />} />
        <Route path="/encargado/espacios/nuevo" element={<FormularioEspacio />} />
        <Route path="/encargado/espacios/:id/editar" element={<FormularioEspacio />} />
        <Route path="/encargado/espacios/:id/equipamiento" element={<EquipamientoEspacio />} />
        <Route path="/encargado/espacios/:id/horario" element={<HorarioEspacio />} />
      </Route>
    </Route>
  </Route>
);
