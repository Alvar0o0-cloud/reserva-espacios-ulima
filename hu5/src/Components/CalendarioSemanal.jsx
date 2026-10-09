export default function CalendarioSemanal() {
    const horas = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];
    const dias = ["Lunes 16", "Martes 17", "Miércoles 18", "Jueves 19", "Viernes 20", "Sábado 21"];

    return <div className="w-full md:w-2/3 bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Disponibilidad</h3>
            <div className="flex items-center gap-4">
                <button type="button" className="p-2 hover:bg-gray-100 rounded-full font-bold text-gray-600 transition">{"<"}</button>
                <span className="font-medium text-gray-700">16 Sep - 21 Sep, 2026</span>
                <button type="button" className="p-2 hover:bg-gray-100 rounded-full font-bold text-gray-600 transition">{">"}</button>
            </div>
        </div>

        <div className="flex gap-4 mb-4 text-sm">
            <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-100 border border-green-300 rounded-sm"></div>
                <span className="text-gray-600">Libre</span>
            </div>
            <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-gray-100 border border-gray-300 rounded-sm"></div>
                <span className="text-gray-600">Ocupado / No disponible</span>
            </div>
        </div>

        <div className="overflow-x-auto">
            <div className="min-w-[600px]">
                {/* Cabecera de días */}
                <div className="grid grid-cols-7 gap-2 mb-2">
                    <div className="w-16"></div> {/* Espacio vacío arriba de las horas */}
                    {
                        dias.map(function(dia) {
                            return <div key={dia} className="text-center font-medium text-sm text-gray-600 py-2">
                                {dia}
                            </div>
                        })
                    }
                </div>

                {/* Filas de horas y bloques libres */}
                <div className="space-y-2">
                    {
                        horas.map(function(hora) {
                            return <div key={hora} className="grid grid-cols-7 gap-2">
                                <div className="w-16 text-right pr-2 text-xs text-gray-500 font-medium py-2 flex items-center justify-end">
                                    {hora}
                                </div>
                                {
                                    dias.map(function(dia) {
                                        return <button key={dia + hora} 
                                            type="button"
                                            className="bg-green-50 border border-green-200 hover:bg-green-100 text-green-700 rounded p-2 text-xs font-medium transition-colors flex flex-col items-center justify-center h-12 cursor-pointer">
                                            Libre
                                        </button>
                                    })
                                }
                            </div>
                        })
                    }
                </div>
            </div>
        </div>
    </div>
}