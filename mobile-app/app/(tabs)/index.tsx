// ==========================
// INDEX.TSX FINAL CLEAN UI
// LOGIN ADMIN & USER
// ==========================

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

export default function LoginScreen() {
  const [username, setUsername] =
    useState('');

  const [password, setPassword] =
    useState('');

  // ==========================
  // LOGIN FUNCTION
  // ==========================

  const login = async () => {
    const data =
      await AsyncStorage.getItem(
        'userAccount'
      );

    const user = data
      ? JSON.parse(data)
      : null;

    // ==========================
    // LOGIN ADMIN
    // ==========================

    if (
      username === 'admin' &&
      password === 'admin123'
    ) {
      await AsyncStorage.removeItem(
        'currentUser'
      );

      const adminData = {
        username: 'admin',
        role: 'admin',
      };

      await AsyncStorage.setItem(
        'currentUser',
        JSON.stringify(adminData)
      );

      Alert.alert(
        'LOGIN ADMIN',
        'Selamat datang Admin 👑'
      );

      router.replace('/dashboard');

      return;
    }

    // ==========================
    // LOGIN USER
    // ==========================

    if (
      user &&
      username === user.username &&
      password === user.password
    ) {
      await AsyncStorage.removeItem(
        'currentUser'
      );

      const userData = {
        username: user.username,
        role: 'user',
      };

      await AsyncStorage.setItem(
        'currentUser',
        JSON.stringify(userData)
      );

      Alert.alert(
        'LOGIN USER',
        `Selamat datang ${user.username} 👤`
      );

      router.replace('/dashboard');

      return;
    }

    // ==========================
    // LOGIN GAGAL
    // ==========================

    Alert.alert(
      'Login Gagal',
      'Username atau password salah'
    );
  };

  return (
    <LinearGradient
      colors={['#00c6ff', '#0072ff']}
      style={styles.container}
    >
      {/* CIRCLE */}
      <View style={styles.topCircle} />

      <View
        style={styles.bottomCircle}
      />

      {/* CARD */}
      <View style={styles.card}>
        <Text style={styles.logo}>
          Kucing Pedia
        </Text>

        <Text style={styles.subtitle}>
          Welcome Back
        </Text>

        {/* USERNAME */}
        <View
          style={styles.inputContainer}
        >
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
        <View
          style={styles.inputContainer}
        >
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

        {/* LOGIN BUTTON */}
        <TouchableOpacity
          onPress={login}
        >
          <LinearGradient
            colors={[
              '#00c6ff',
              '#0072ff',
            ]}
            style={
              styles.loginButton
            }
          >
            <Text
              style={
                styles.loginButtonText
              }
            >
              Login
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* REGISTER */}
        <TouchableOpacity
          onPress={() =>
            router.push('/register')
          }
        >
          <Text
            style={
              styles.registerText
            }
          >
            Belum punya akun?
            Register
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

  logo: {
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

  loginButton: {
    paddingVertical: 18,

    borderRadius: 18,

    alignItems: 'center',

    marginTop: 10,
  },

  loginButtonText: {
    color: 'white',

    fontWeight: 'bold',

    fontSize: 18,
  },

  registerText: {
    textAlign: 'center',

    marginTop: 25,

    color: '#0072ff',

    fontWeight: 'bold',

    fontSize: 15,
  },
});