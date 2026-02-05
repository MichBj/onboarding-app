import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation, route }) {
  const userNameFromRegister = route?.params?.userName || '';
  const passwordFromRegister = route?.params?.password || '';
  const [user, setUser] = useState(userNameFromRegister);
  const [password, setPassword] = useState(passwordFromRegister);
  const [error, setError] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ingresar</Text>
      <Text style={styles.subtitle}>Usa tu usuario creado para ingresar.</Text>
      <Text style={styles.label}>Usuario</Text>
      <TextInput
        style={styles.input}
        value={user}
        onChangeText={setUser}
        placeholder={userNameFromRegister || 'Usuario'}
        autoCapitalize="none"
      />
      <Text style={styles.label}>Contraseña</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Contraseña"
        secureTextEntry
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (!user || !password) {
            setError('Completa ambos campos');
            return;
          }
          if (user === userNameFromRegister && password === passwordFromRegister) {
            navigation.navigate('WelcomeUser', { userName: user });
          } else {
            setError('Credenciales incorrectas');
          }
        }}
      >
        <Text style={styles.buttonText}>Ingresar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginTop: 10,
  },
  input: {
    width: 220,
    fontSize: 16,
    color: '#333',
    padding: 10,
    borderWidth: 1,
    borderColor: '#eaeaea',
    borderRadius: 5,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 10,
    borderRadius: 5,
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
});
