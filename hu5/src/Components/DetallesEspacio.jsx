export default function DetallesEspacio() {
    return <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow-md border border-gray-200 h-fit">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Auditorio O-101</h2>
        <span className="inline-block bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-semibold mb-4">
            Disponible
        </span>
        
        <div className="space-y-4 text-sm text-gray-600">
            <div>
                <p className="font-semibold text-gray-700">Ubicación</p>
                <p>Sede Monterrico - Pabellón O, Piso 1</p>
            </div>
            <div>
                <p className="font-semibold text-gray-700">Aforo</p>
                <p>50 personas</p>
            </div>
            <div>
                <p className="font-semibold text-gray-700">Equipamiento</p>
                <ul className="list-disc list-inside mt-1">
                    <li>1 Proyector multimedia</li>
                    <li>1 Pizarra acrílica</li>
                    <li>2 Micrófonos inalámbricos</li>
                    <li>1 Computadora de escritorio</li>
                </ul>
            </div>
        </div>
    </div>
}