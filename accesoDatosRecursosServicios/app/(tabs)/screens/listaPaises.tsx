import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet, SafeAreaView } from 'react-native';
import { ControladorCovid } from '../controllers/controladorCovid';
import { Pais } from '../modelos/pais';
import { TarjetaPais } from '../componentes/tarjetaPais';

export const ListaPaises = ({ navigation }: any) => {
  const [paises, setPaises] = useState<Pais[]>([]);

  useEffect(() => {
    ControladorCovid.obtenerTodos().then(setPaises);
  }, []);

  return (
    <SafeAreaView style={estilos.contenedor}>
      <View style={estilos.barraSuperior}>
        <Text style={estilos.textoBarra}>Casos Covid-19</Text>
      </View>
      <FlatList
        data={paises}
        keyExtractor={(item) => item.nombre}
        renderItem={({ item }) => (
          <TarjetaPais
            pais={item}
            alPresionar={() => navigation.navigate('Detalle', { pais: item })}
          />
        )}
      />
    </SafeAreaView>
  );
};

const estilos = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#fff' },
  barraSuperior: {
    backgroundColor: '#ff80ab',
    padding: 15,
    alignItems: 'center',
  },
  textoBarra: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
});