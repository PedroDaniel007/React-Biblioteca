import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Sair() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Você saiu!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // fundo escuro
    justifyContent: 'center',
    alignItems: 'center',
  },
  texto: {
    color: '#000',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
