import axios from 'axios';
import { Pais } from '../modelos/pais';

const API_url = 'https://disease.sh/v3/covid-19';

export class ServicioApi {
  static async obtenerPaises(): Promise<Pais[]> {
    try {
      const respuesta = await axios.get(`${API_url}/countries`, { timeout: 10000 });
      return respuesta.data.map((item: any): Pais => ({
        nombre: item.country,
        casos: item.cases,
        recuperados: item.recovered,
        fallecidos: item.deaths,
        poblacion: item.population,
        infoPais: {
          bandera: item.countryInfo.flag,
          iso2: item.countryInfo.iso2,
        },
      }));
    } catch (error: any) {
      if (error.code === 'ECONNABORTED') console.warn('El tiempo de espera se ha agotado');
      else console.error('Error al obtener países:', error.message);
      return [];
    }
  }

  static async obtenerHistorialPais(nombrePais: string) {
    try {
      const respuesta = await axios.get(`${API_url}/historical/${nombrePais}?lastdays=60`);
      return respuesta.data;
    } catch (error) {
      console.error('Error al obtener el historial del país:', error);
      return null;
    }
  }
}