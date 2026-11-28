import { useEffect, useState } from "react";
import { EspaciosContext } from "./espaciosContext.js";
import * as servicio from "../servicios/espaciosService.js";

const CATALOGOS_VACIOS = { sedes: [], tiposEspacio: [], equipamientos: [] };
const RESERVAS_VACIAS = { vigentes: {}, totales: {} };

// Estado compartido del catálogo. Los componentes nunca llaman al servicio
// directamente: usan las acciones de este Context mediante useEspacios().
export function EspaciosProvider({ children }) {
  const [espacios, setEspacios] = useState([]);
  const [catalogos, setCatalogos] = useState(CATALOGOS_VACIOS);
  const [reservas, setReservas] = useState(RESERVAS_VACIAS);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [aviso, setAviso] = useState(null);

  useEffect(() => {
    let activo = true;
    Promise.all([servicio.cargarCatalogo(), servicio.contarReservas()])
      .then(([datos, conteo]) => {
        if (!activo) return;
        setEspacios(datos.espacios);
        setCatalogos(datos.catalogos);
        setReservas(conteo);
      })
      .catch((e) => activo && setError(e.message))
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, []);

  // El aviso (mensaje de resultado) desaparece solo después de unos segundos.
  useEffect(() => {
    if (!aviso) return;
    const temporizador = setTimeout(() => setAviso(null), 4500);
    return () => clearTimeout(temporizador);
  }, [aviso]);

  const mostrarAviso = (tipo, texto) => setAviso({ tipo, texto, id: Date.now() });
  const cerrarAviso = () => setAviso(null);

  const reemplazarEnLista = (actualizado) =>
    setEspacios((lista) => lista.map((e) => (e.id_espacio === actualizado.id_espacio ? actualizado : e)));

  async function crear(datos) {
    const nuevo = await servicio.crearEspacio(datos);
    setEspacios((lista) => [...lista, nuevo]);
    return nuevo;
  }

  async function actualizarDatos(id, datos) {
    const actualizado = await servicio.actualizarDatosGenerales(id, datos);
    reemplazarEnLista(actualizado);
    return actualizado;
  }

  async function actualizarEquipamiento(id, filas) {
    const resultado = await servicio.actualizarEquipamiento(id, filas);
    reemplazarEnLista(resultado.espacio);
    setCatalogos(resultado.catalogos); // puede haber ítems nuevos en EQUIPAMIENTO
    return resultado.espacio;
  }

  async function actualizarHorario(id, horario) {
    const actualizado = await servicio.actualizarHorario(id, horario);
    reemplazarEnLista(actualizado);
    return actualizado;
  }

  // Devuelve { espacio, canceladas }. Si se cancelaron reservas, se recalcula el conteo.
  async function cambiarEstado(id, estadoNuevo, motivo) {
    const resultado = await servicio.cambiarEstadoEspacio(id, estadoNuevo, motivo);
    reemplazarEnLista(resultado.espacio);
    if (resultado.canceladas > 0) setReservas(await servicio.contarReservas());
    return resultado;
  }

  async function eliminar(id) {
    await servicio.eliminarEspacio(id);
    setEspacios((lista) => lista.filter((e) => e.id_espacio !== id));
  }

  const valor = {
    espacios,
    catalogos,
    reservasVigentes: reservas.vigentes,
    reservasTotales: reservas.totales,
    cargando,
    error,
    aviso,
    mostrarAviso,
    cerrarAviso,
    // Los parámetros de la URL llegan como texto; los id del diagrama son números.
    obtenerPorId: (id) => espacios.find((e) => e.id_espacio === Number(id)),
    crear,
    actualizarDatos,
    actualizarEquipamiento,
    actualizarHorario,
    cambiarEstado,
    eliminar,
  };

  return <EspaciosContext.Provider value={valor}>{children}</EspaciosContext.Provider>;
}
