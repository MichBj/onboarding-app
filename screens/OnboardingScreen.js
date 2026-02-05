import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';

const steps = [
  { title: 'Bienvenido', text: '¡Gracias por usar nuestra app!' },
  { title: 'Beneficios y permisos', text: 'Acceso rápido, gestión eficiente, soporte.\n\nSolicitamos permisos para mejorar tu experiencia.' }
];

export default function OnboardingScreen({ navigation }) {
  const [step, setStep] = useState(0);

  return (
    <View style={styles.outerContainer}>
      <View style={styles.card}>
        <Text style={styles.title}>{steps[step].title}</Text>
        <Text style={styles.text}>{steps[step].text}</Text>
        <View style={styles.buttonRow}>
          {step < steps.length - 1 ? (
            <>
              {step > 0 && (
                <TouchableOpacity style={styles.button} onPress={() => setStep(step - 1)}>
                  <Text style={styles.buttonText}>Atrás</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={styles.button} onPress={() => setStep(step + 1)}>
                <Text style={styles.buttonText}>Siguiente</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.buttonGroup}>
              <TouchableOpacity style={styles.button} onPress={() => setStep(step - 1)}>
                <Text style={styles.buttonText}>Atrás</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Register')}>
                <Text style={styles.buttonText}>Crear usuario</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')}>
                <Text style={styles.buttonText}>Iniciar sesión</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 28,
    width: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#222',
    textAlign: 'center',
  },
  text: {
    fontSize: 15,
    color: '#555',
    marginBottom: 24,
    textAlign: 'center',
  },
  buttonRow: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 8,
    paddingHorizontal: 0,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginHorizontal: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  linkButton: {
    marginTop: 8,
  },
  link: {
    color: '#2563eb',
    fontSize: 14,
    textAlign: 'center',
  },
});
