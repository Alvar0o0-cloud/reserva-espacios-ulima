import DetallesEspacio from "../Components/DetallesEspacio.jsx"
import CalendarioSemanal from "../Components/CalendarioSemanal.jsx"

export default function DisponibilidadPage() {
    return <div className="bg-gray-50 min-h-screen p-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
            <DetallesEspacio />
            <CalendarioSemanal />
        </div>
    </div>
}