import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import DisponibilidadPage from "./Pages/DisponibilidadPage";

export default function App() {
    return <BrowserRouter>
        <Routes>
            {/* Cargamos la HU-3 directamente en la ruta raíz */}
            <Route path="/" element={ <DisponibilidadPage /> } />
        </Routes>
    </BrowserRouter>
}