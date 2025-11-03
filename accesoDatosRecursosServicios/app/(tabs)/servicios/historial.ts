export class ServicioHistorial {
  static procesarDatos(historial: Record<string, number>) {
    const entradas = Object.entries(historial);
    const etiquetas = entradas.map(([fecha]) => {
      const [mes, dia] = fecha.split('/');
      return `${dia.padStart(2, '0')}/${mes.padStart(2, '0')}`;
    });
    const datos = entradas.map(([, valor]) => valor);
    return { etiquetas, datos };
  }
}