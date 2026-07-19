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

import {
  router,
  useLocalSearchParams,
} from 'expo-router';

import { LinearGradient } from 'expo-linear-gradient';

import * as ImagePicker from 'expo-image-picker';

export default function EditScreen() {
  const params =
    useLocalSearchParams();

  const [name, setName] =
    useState(
      String(params.name || '')
    );

  const [breed, setBreed] =
    useState(
      String(params.breed || '')
    );

  const [image, setImage] =
    useState(
      String(params.image || '')
    );

  const [price, setPrice] =
    useState(
      String(params.price || '')
    );

  // ======================
  // PILIH FOTO GALERI
  // ======================

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (
      permission.status !==
      'granted'
    ) {
      Alert.alert(
        'Izin Ditolak',
        'Izinkan akses galeri terlebih dahulu'
      );

      return;
    }

    const result =
      await ImagePicker.launchImageLibraryAsync(
        {
          mediaTypes:
            ImagePicker.MediaTypeOptions.Images,

          allowsEditing: true,

          quality: 1,
        }
      );

    if (!result.canceled) {
      setImage(
        result.assets[0].uri
      );
    }
  };

  // ======================
  // UPDATE DATA
  // ======================

  const updateData = async () => {
    try {
      const data =
        await AsyncStorage.getItem(
          'cats'
        );

      let cats = data
        ? JSON.parse(data)
        : [];

      const updatedCats =
        cats.map((cat: any) => {
          if (
            cat.id ==
            Number(params.id)
          ) {
            return {
              ...cat,
              name,
              breed,
              image,
              price:
                Number(price),
            };
          }

          return cat;
        });

      await AsyncStorage.setItem(
        'cats',
        JSON.stringify(
          updatedCats
        )
      );

      Alert.alert(
        'Berhasil',
        'Data berhasil diupdate'
      );

      router.replace(
        '/dashboard'
      );
    } catch (error) {
      console.log(error);
    }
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
            Edit Kucing
          </Text>

          {/* PREVIEW FOTO */}
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.preview}
            />
          ) : (
            <View
              style={styles.emptyImage}
            >
              <Text
                style={
                  styles.emptyText
                }
              >
                Belum Ada Foto
              </Text>
            </View>
          )}

          {/* BUTTON PILIH FOTO */}
          <TouchableOpacity
            style={styles.photoButton}
            onPress={pickImage}
          >
            <Text
              style={
                styles.photoButtonText
              }
            >
              Pilih Foto Kucing
            </Text>
          </TouchableOpacity>

          {/* INPUT NAMA */}
          <TextInput
            placeholder="Nama Kucing"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          {/* INPUT BREED */}
          <TextInput
            placeholder="Ras Kucing"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            value={breed}
            onChangeText={setBreed}
          />

          {/* INPUT HARGA */}
          <TextInput
            placeholder="Harga Kucing"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          {/* BUTTON UPDATE */}
          <TouchableOpacity
            style={styles.button}
            onPress={updateData}
          >
            <Text
              style={styles.buttonText}
            >
              Update
            </Text>
          </TouchableOpacity>

          {/* BUTTON KEMBALI */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              router.back()
            }
          >
            <Text
              style={styles.buttonText}
            >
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
  },

  card: {
    backgroundColor: 'white',

    borderRadius: 30,

    padding: 25,

    marginHorizontal: 20,

    marginTop: 80,

    marginBottom: 40,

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

    marginBottom: 25,
  },

  preview: {
    width: '100%',

    height: 220,

    borderRadius: 20,

    marginBottom: 20,
  },

  emptyImage: {
    width: '100%',

    height: 220,

    borderRadius: 20,

    backgroundColor: '#e2e8f0',

    justifyContent: 'center',

    alignItems: 'center',

    marginBottom: 20,
  },

  emptyText: {
    color: '#64748b',

    fontSize: 16,
  },

  photoButton: {
    backgroundColor: '#00c6ff',

    padding: 16,

    borderRadius: 16,

    alignItems: 'center',

    marginBottom: 20,
  },

  photoButtonText: {
    color: 'white',

    fontWeight: 'bold',

    fontSize: 16,
  },

  input: {
    backgroundColor: '#f1f5f9',

    padding: 18,

    borderRadius: 16,

    marginBottom: 18,

    fontSize: 16,

    color: '#0f172a',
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