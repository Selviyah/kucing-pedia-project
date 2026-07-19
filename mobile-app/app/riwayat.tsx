import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { router } from 'expo-router';

import { LinearGradient } from 'expo-linear-gradient';

import {
  Ionicons,
} from '@expo/vector-icons';

export default function RiwayatScreen() {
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
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>
            Riwayat Pembelian
          </Text>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              router.back()
            }
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="white"
            />
          </TouchableOpacity>
        </View>

        {/* CARD */}
        <View style={styles.card}>
          <Text style={styles.catName}>
            Persian Cat
          </Text>

          <Text style={styles.date}>
            Dibeli pada:
            12 Mei 2026
          </Text>

          <Text style={styles.price}>
            Rp 2.500.000
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.catName}>
            Anggora Cat
          </Text>

          <Text style={styles.date}>
            Dibeli pada:
            20 Mei 2026
          </Text>

          <Text style={styles.price}>
            Rp 3.000.000
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    marginTop: 70,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },

  title: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },

  backButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor:
      'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 28,
    padding: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },

  catName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },

  date: {
    marginTop: 10,
    color: '#64748b',
    fontSize: 16,
  },

  price: {
    marginTop: 15,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0072ff',
  },
});