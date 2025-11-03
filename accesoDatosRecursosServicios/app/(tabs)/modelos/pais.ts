export interface Pais {
  nombre: string;
  casos: number;
  recuperados: number;
  fallecidos: number;
  poblacion: number;
  infoPais: {
    bandera: string;
    iso2: string;
  };
}
