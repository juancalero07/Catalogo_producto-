// Producto.js
import React from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

function Producto(props) {
  return (
    <View style={styles.container}>
      <Image source={props.imagen} style={styles.imagen} />

      <MaterialCommunityIcons name="heart-outline" size={20} color="#fff" style={styles.heart} />

      <Text style={styles.nombre}>{props.nombre + ''}</Text>
      <Text style={styles.precio}>{props.precio + ''}</Text>
      <Text style={styles.tiempo}>{props.tiempo + ''}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 160,
    margin: 10,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#b6adecff',
    alignItems: 'center',
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imagen: {
    width: 140,
    height: 140,
    borderRadius: 10,
  },
  heart: {
    position: 'absolute',
    top: 199,
    right: 7,
  },
  nombre: {
    marginTop: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
    color: '#333',
  },
  precio: {
    marginTop: 4,
    color: '#4CAF50',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },
  tiempo: {
    color: 'gray',
    fontSize: 12,
    marginTop: 3,
  },
});

export default Producto;
