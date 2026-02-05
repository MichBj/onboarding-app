import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function WelcomeUserScreen({ route }) {
  const { userName } = route.params || {};
  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Bienvenido{userName ? `, ${userName}` : ''}!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#7c3aed', // Morado
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcome: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
});
