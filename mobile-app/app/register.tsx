import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { router } from 'expo-router';

import { useState } from 'react';

import { LinearGradient } from 'expo-linear-gradient';

import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen() {
  const [username, setUsername] =
    useState('');

  const [password, setPassword] =
    useState('');

  const register = async () => {
    if (
      username === '' ||
      password === ''
    ) {
      Alert.alert(
        'Error',
        'Semua data harus diisi'
      );

      return;
    }

    const userData = {
      username,
      password,
    };

    await AsyncStorage.setItem(
      'userAccount',
      JSON.stringify(userData)
    );

    Alert.alert(
      'Berhasil',
      'Register berhasil'
    );

    router.replace('/');
  };

  return (
    <LinearGradient
      colors={['#00c6ff', '#0072ff']}
      style={styles.container}
    >
      <View style={styles.topCircle} />

      <View style={styles.bottomCircle} />

      <View style={styles.card}>
        <Text style={styles.title}>
          Register
        </Text>

        <Text style={styles.subtitle}>
          Create New Account
        </Text>

        {/* USERNAME */}
        <View style={styles.inputContainer}>
          <Ionicons
            name="person-outline"
            size={22}
            color="#0072ff"
          />

          <TextInput
            placeholder="Username"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.inputContainer}>
          <Ionicons
            name="lock-closed-outline"
            size={22}
            color="#0072ff"
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#94a3b8"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={register}
        >
          <Text style={styles.buttonText}>
            Register
          </Text>
        </TouchableOpacity>

        {/* LOGIN */}
        <TouchableOpacity
          onPress={() =>
            router.replace('/')
          }
        >
          <Text style={styles.loginText}>
            Sudah punya akun? Login
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  topCircle: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 200,
    backgroundColor:
      'rgba(255,255,255,0.15)',
    top: -80,
    left: -60,
  },

  bottomCircle: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 200,
    backgroundColor:
      'rgba(255,255,255,0.15)',
    bottom: -80,
    right: -60,
  },

  card: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 35,
    padding: 28,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },

    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },

  title: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#0072ff',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 18,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 35,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 18,
    paddingHorizontal: 15,
    marginBottom: 18,
    height: 60,
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#0f172a',
  },

  button: {
    backgroundColor: '#0072ff',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },

  loginText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#0072ff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});