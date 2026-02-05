import React, { useRef, useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { saveUser, getUsers } from '../helper/userdb';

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
  phone: Yup.string()
    .required('El teléfono es obligatorio')
    .matches(/^\d{7,15}$/, 'Teléfono inválido'),
  address: Yup.string().required('La dirección es obligatoria').min(5, 'Mínimo 5 caracteres'),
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
  const [success, setSuccess] = useState(false);
  const [createdUser, setCreatedUser] = useState(null);

  const formik = useFormik({
    initialValues: { name: '', email: '', phone: '', address: '', password: '', confirm: '' },
    validationSchema,
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: async (values) => {
      setSubmitting(true);
      // Guardar usuario en la base de datos persistente
      const userToSave = {
        name: values.name,
        email: values.email,
        phone: values.phone,
        address: values.address,
        password: values.password
      };
      const ok = await saveUser(userToSave);
      setSubmitting(false);
      if (ok) {
        setCreatedUser(values);
        setSuccess(true);
      } else {
        Alert.alert('Error', 'No se pudo guardar el usuario.');
      }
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
        {!success ? (
          <>
            <Text style={{ fontSize: 14, color: '#4CAF50', marginBottom: 8 }}>Crear cuenta</Text>
            <Text style={styles.title}>Registro de usuario</Text>
            <Text style={styles.subtitle}>Completa todos los campos para crear tu cuenta.</Text>
            <Text style={styles.label}>Nombre</Text>
            <TextInput
              style={styles.input}
              value={formik.values.name}
              onChangeText={formik.handleChange('name')}
              onBlur={formik.handleBlur('name')}
              ref={formik.errors.name ? firstErrorRef : null}
              accessibilityLabel="Nombre"
              placeholder="Nombre completo"
              returnKeyType="next"
            />
            {formik.errors.name && <Text style={styles.error}>❗ {formik.errors.name}</Text>}

            <Text style={styles.label}>Correo electrónico</Text>
            <TextInput
              style={styles.input}
              value={formik.values.email}
              onChangeText={formik.handleChange('email')}
              onBlur={formik.handleBlur('email')}
              accessibilityLabel="Correo electrónico"
              placeholder="correo@ejemplo.com"
              keyboardType="email-address"
              returnKeyType="next"
            />
            {formik.errors.email && <Text style={styles.error}>❗ {formik.errors.email}</Text>}

            <Text style={styles.label}>Teléfono</Text>
            <TextInput
              style={styles.input}
              value={formik.values.phone}
              onChangeText={formik.handleChange('phone')}
              onBlur={formik.handleBlur('phone')}
              accessibilityLabel="Teléfono"
              placeholder="Ej: 3001234567"
              keyboardType="phone-pad"
              returnKeyType="next"
            />
            {formik.errors.phone && <Text style={styles.error}>❗ {formik.errors.phone}</Text>}

            <Text style={styles.label}>Dirección</Text>
            <TextInput
              style={styles.input}
              value={formik.values.address}
              onChangeText={formik.handleChange('address')}
              onBlur={formik.handleBlur('address')}
              accessibilityLabel="Dirección"
              placeholder="Dirección de residencia"
              returnKeyType="next"
            />
            {formik.errors.address && <Text style={styles.error}>❗ {formik.errors.address}</Text>}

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

            <Text style={styles.label}>Confirmar contraseña</Text>
            <TextInput
              style={styles.input}
              value={formik.values.confirm}
              onChangeText={formik.handleChange('confirm')}
              onBlur={formik.handleBlur('confirm')}
              accessibilityLabel="Confirmar contraseña"
              placeholder="Repite la contraseña"
              secureTextEntry
              returnKeyType="done"
            />
            {formik.errors.confirm && <Text style={styles.error}>❗ {formik.errors.confirm}</Text>}

            <TouchableOpacity
              style={styles.submitButton}
              onPress={formik.handleSubmit}
              disabled={submitting}
            >
              <Text style={styles.submitButtonText}>{submitting ? 'Registrando...' : 'Registrar'}</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 18, color: '#4CAF50', marginBottom: 16 }}>Usuario creado con éxito</Text>
            <TouchableOpacity
              style={styles.submitButton}
              onPress={() => navigation.navigate('Login', { userName: createdUser.name, password: createdUser.password })}
            >
              <Text style={styles.submitButtonText}>Siguiente</Text>
            </TouchableOpacity>
          </View>
        )}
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
