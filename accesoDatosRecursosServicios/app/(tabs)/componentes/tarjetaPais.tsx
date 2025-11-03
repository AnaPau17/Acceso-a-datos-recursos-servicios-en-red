import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Pais } from '../modelos/pais';

interface Props {
  pais: Pais;
  alPresionar: () => void;
}

export const TarjetaPais: React.FC<Props> = ({ pais, alPresionar }) => (
  <TouchableOpacity onPress={alPresionar} style={estilos.tarjeta}>
    <Image source={{ uri: pais.infoPais.bandera }} style={estilos.bandera} />
    <Text style={estilos.nombre}>{pais.nombre}</Text>
    <Text style={estilos.casos}>Casos: {pais.casos.toLocaleString()}</Text>
  </TouchableOpacity>
);

const estilos = StyleSheet.create({
  tarjeta: {
    alignItems: 'center',
    backgroundColor: '#ffe4ec',
    borderRadius: 10,
    margin: 10,
    padding: 15,
  },
  bandera: {
    width: 80,
    height: 50,
    borderRadius: 5,
  },
  nombre: {
    marginTop: 8,
    fontWeight: 'bold',
    fontSize: 16,
  },
  casos: {
    marginTop: 5,
    fontSize: 14,
  },
});