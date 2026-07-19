import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { router } from 'expo-router';

import { LinearGradient } from 'expo-linear-gradient';

import * as ImagePicker from 'expo-image-picker';

import { Ionicons } from '@expo/vector-icons';

export default function TambahScreen() {

  const [name, setName] =
    useState('');

  const [breed, setBreed] =
    useState('');

  const [price, setPrice] =
    useState('');

  const [image, setImage] =
    useState<any>(null);

  const pilihGambar = async () => {

    const result =
      await ImagePicker.launchImageLibraryAsync({

        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,

        allowsEditing: true,

        aspect: [4, 4],

        quality: 1,

      });

    if (!result.canceled) {

      setImage(
        result.assets[0].uri
      );

    }

  };

  const simpanData = async () => {

    if (
      name === '' ||
      breed === '' ||
      price === '' ||
      image === null
    ) {

      Alert.alert(
        'Error',
        'Semua data harus diisi'
      );

      return;

    }

    const dataLama =
      await AsyncStorage.getItem(
        'cats'
      );

    const cats = dataLama
      ? JSON.parse(dataLama)
      : [];

    const dataBaru = {

      id: Date.now(),

      name,

      breed,

      price: Number(price),

      image,

    };

    cats.push(dataBaru);

    await AsyncStorage.setItem(
      'cats',
      JSON.stringify(cats)
    );

    Alert.alert(
      'Berhasil',
      'Data kucing berhasil ditambahkan'
    );

    router.replace('/dashboard');

  };

  return (

    <LinearGradient
      colors={['#00c6ff', '#0072ff']}
      style={styles.container}
    >

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        <View style={styles.card}>

          <Text style={styles.title}>
            Tambah Kucing
          </Text>

          <TextInput
            placeholder="Nama Kucing"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          <TextInput
            placeholder="Ras Kucing"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            value={breed}
            onChangeText={setBreed}
          />

          <TextInput
            placeholder="Harga Kucing"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          <TouchableOpacity
            style={styles.imagePicker}
            onPress={pilihGambar}
          >

            <Ionicons
              name="image"
              size={35}
              color="#00c6ff"
            />

            <Text style={styles.imageText}>
              Pilih Foto Dari Galeri
            </Text>

          </TouchableOpacity>

          {image && (

            <Image
              source={{ uri: image }}
              style={styles.previewImage}
            />

          )}

          <TouchableOpacity
            style={styles.button}
            onPress={simpanData}
          >

            <Text style={styles.buttonText}>
              Simpan
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              router.back()
            }
          >

            <Text style={styles.buttonText}>
              Kembali
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </LinearGradient>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: 'white',

    borderRadius: 30,

    padding: 25,

    marginTop: 80,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.1,

    shadowRadius: 5,

    elevation: 5,
  },

  title: {
    fontSize: 32,

    fontWeight: 'bold',

    color: '#0072ff',

    textAlign: 'center',

    marginBottom: 30,
  },

  input: {
    backgroundColor: '#f1f5f9',

    padding: 18,

    borderRadius: 16,

    marginBottom: 18,

    fontSize: 16,

    color: '#0f172a',
  },

  imagePicker: {
    backgroundColor: 'white',

    borderWidth: 2,

    borderColor: '#dbeafe',

    borderStyle: 'dashed',

    padding: 25,

    borderRadius: 20,

    justifyContent: 'center',

    alignItems: 'center',

    marginBottom: 20,
  },

  imageText: {
    marginTop: 10,

    fontSize: 16,

    fontWeight: 'bold',

    color: '#0f172a',
  },

  previewImage: {
    width: '100%',

    height: 220,

    borderRadius: 20,

    marginBottom: 20,
  },

  button: {
    backgroundColor: '#00c6ff',

    padding: 18,

    borderRadius: 18,

    alignItems: 'center',

    marginTop: 10,
  },

  backButton: {
    backgroundColor: '#00c6ff',

    padding: 18,

    borderRadius: 18,

    alignItems: 'center',

    marginTop: 15,
  },

  buttonText: {
    color: 'white',

    fontWeight: 'bold',

    fontSize: 18,
  },

});