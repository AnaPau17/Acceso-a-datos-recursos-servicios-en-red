import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { ControladorCovid } from '../controllers/controladorCovid';

const anchoPantalla = Dimensions.get('window').width;

export const DetallePais = ({ route }: any) => {
  const { pais } = route.params;
  const [historial, setHistorial] = useState<any>(null);

  useEffect(() => {
    ControladorCovid.obtenerHistorial(pais.nombre).then(setHistorial);
  }, []);

  if (!historial) return <Text>Cargando datos...</Text>;

  return (
    <ScrollView style={estilos.contenedor}>
      <View style={estilos.barraSuperior}>
        <Text style={estilos.textoBarra}>{pais.nombre}</Text>
      </View>

      <Image source={{ uri: pais.infoPais.bandera }} style={estilos.bandera} />

      <Text style={estilos.dato}>Casos: {pais.casos.toLocaleString()}</Text>
      <Text style={estilos.dato}>Recuperados: {pais.recuperados.toLocaleString()}</Text>
      <Text style={estilos.dato}>Fallecidos: {pais.fallecidos.toLocaleString()}</Text>

      <LineChart
        data={{
          labels: historial.etiquetas,
          datasets: [{ data: historial.datos }],
        }}
        width={anchoPantalla - 20}
        height={220}
        yAxisLabel=""
        chartConfig={{
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          color: (opacity = 1) => `rgba(255, 105, 180, ${opacity})`,
        }}
        bezier
        style={estilos.grafica}
      />
    </ScrollView>
  );
};

const estilos = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#fff' },
  barraSuperior: { backgroundColor: '#ff80ab', padding: 15, alignItems: 'center' },
  textoBarra: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  bandera: { width: 150, height: 90, alignSelf: 'center', marginVertical: 20 },
  dato: { textAlign: 'center', fontSize: 16, marginVertical: 5 },
  grafica: { marginVertical: 20, alignSelf: 'center' },
});
