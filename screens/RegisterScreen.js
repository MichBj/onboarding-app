import React, { useRef, useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const checkEmailExists = async (email) => {
  await new Promise((r) => setTimeout(r, 500));
  return email === 'test@demo.com';
};

const validationSchema = Yup.object({
  name: Yup.string().required('El nombre es obligatorio').min(2, 'Mínimo 2 caracteres'),
  email: Yup.string()
    .email('Correo inválido')
    .required('El correo es obligatorio')
    .test('email-exists', 'El correo ya está registrado', async (value) => {
      if (!value) return true;
      return !(await checkEmailExists(value));
    }),
  password: Yup.string()
    .required('La contraseña es obligatoria')
    .min(8, 'Mínimo 8 caracteres')
    .matches(/[A-Z]/, 'Debe contener una mayúscula')
    .matches(/[a-z]/, 'Debe contener una minúscula')
    .matches(/[0-9]/, 'Debe contener un número'),
  confirm: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Las contraseñas no coinciden')
    .required('Confirma tu contraseña'),
});

export default function RegisterScreen({ navigation }) {
  const firstErrorRef = useRef(null);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '', confirm: '' },
    validationSchema,
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: async (values) => {
      setSubmitting(true);
      await new Promise((r) => setTimeout(r, 500));
      setSubmitting(false);
      navigation.navigate('Login', { userName: values.name });
    },
  });

  React.useEffect(() => {
    if (formik.isSubmitting && formik.errors) {
      const firstErrorKey = Object.keys(formik.errors)[0];
      if (firstErrorRef.current) {
        firstErrorRef.current.focus();
      }
    }
  }, [formik.isSubmitting, formik.errors]);

  return (
    <View style={styles.outerContainer}>
      <View style={styles.formContainer}>
        <Text style={{ fontSize: 14, color: '#4CAF50', marginBottom: 8 }}>Crear cuenta</Text>
        <Text style={styles.title}>Inicia sesión</Text>
        <Text style={styles.subtitle}>Accede a tu cuenta para gestionar recursos.</Text>
        <Text style={styles.label}>Usuario</Text>
        <TextInput
          style={styles.input}
          value={formik.values.name}
          onChangeText={formik.handleChange('name')}
          onBlur={formik.handleBlur('name')}
          ref={formik.errors.name ? firstErrorRef : null}
          accessibilityLabel="Usuario"
          placeholder="admin"
          returnKeyType="next"
        />
        {formik.errors.name && <Text style={styles.error}>❗ {formik.errors.name}</Text>}

        <Text style={styles.label}>Contraseña</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            value={formik.values.password}
            onChangeText={formik.handleChange('password')}
            onBlur={formik.handleBlur('password')}
            secureTextEntry={!showPassword}
            ref={formik.errors.password ? firstErrorRef : null}
            accessibilityLabel="Contraseña"
            placeholder="••••••••"
            returnKeyType="done"
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
            <Text style={{ color: '#888' }}>{showPassword ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        </View>
        {formik.errors.password && <Text style={styles.error}>❗ {formik.errors.password}</Text>}

        <TouchableOpacity
          style={styles.submitButton}
          onPress={formik.handleSubmit}
        >
          <Text style={styles.submitButtonText}>Registrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 30,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eaeaea',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
  },
  label: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 5,
  },
  input: {
    fontSize: 16,
    color: '#333333',
    padding: 10,
    borderWidth: 1,
    borderColor: '#eaeaea',
    borderRadius: 5,
  },
  error: {
    fontSize: 14,
    color: 'red',
    marginBottom: 10,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 5,
  },
  eyeButton: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#eaeaea',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#eaeaea',
  },
  submitButtonText: {
    fontSize: 16,
    color: '#ffffff',
  },
});
