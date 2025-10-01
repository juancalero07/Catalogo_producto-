// Categoria.js
import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

function Categoria(props) {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name={props.icono} size={30} color="#6A5ACD" />
      <Text style={styles.nombre}>{props.nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    margin: 30,
  },
  nombre: {
    marginTop: 5,
    color: '#6A5ACD',
  },
});

export default Categoria;