import { ServicioApi } from '../servicios/API';
import { ServicioHistorial } from '../servicios/historial';
import { Pais } from '../modelos/pais';

export class ControladorCovid {
  static async obtenerTodos(): Promise<Pais[]> {
    const paises = await ServicioApi.obtenerPaises();
    return paises.sort((a, b) => b.casos - a.casos);
  }

  static async obtenerHistorial(nombrePais: string) {
    const datos = await ServicioApi.obtenerHistorialPais(nombrePais);
    if (!datos) return null;
    return ServicioHistorial.procesarDatos(datos.timeline.cases);
  }
}