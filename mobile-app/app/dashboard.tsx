import React, {
  useState,
  useCallback,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  TextInput,
  Modal,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  router,
  useFocusEffect,
} from 'expo-router';

import {
  Ionicons,
} from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

export default function DashboardScreen() {

  const [cats, setCats] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);

  const [search, setSearch] =
    useState('');

  const [showProfile, setShowProfile] =
    useState(false);

  const loadUser = async () => {

    try {

      const data =
        await AsyncStorage.getItem(
          'currentUser'
        );

      if (data) {

        setUser(
          JSON.parse(data)
        );

      }

    } catch (error) {

      console.log(error);

    }

  };

  const loadCats = async () => {

    try {

      const data =
        await AsyncStorage.getItem(
          'cats'
        );

      if (data) {

        const parsedData =
          JSON.parse(data);

        setCats(parsedData);

      }

    } catch (error) {

      console.log(error);

    }

  };

  useFocusEffect(

    useCallback(() => {

      loadUser();

      loadCats();

    }, [])

  );

  const hapusKucing =
    async (id: number) => {

      const dataBaru =
        cats.filter(
          (item) =>
            item.id !== id
        );

      setCats(dataBaru);

      await AsyncStorage.setItem(
        'cats',
        JSON.stringify(
          dataBaru
        )
      );

      Alert.alert(
        'Berhasil',
        'Data berhasil dihapus'
      );

    };

  return (

    <View
      style={styles.container}
    >

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        <View
          style={styles.topContainer}
        >

          <LinearGradient
            colors={[
              '#00c6ff',
              '#0072ff',
            ]}
            style={
              styles.headerBackground
            }
          >

            <View
              style={styles.header}
            >

              <View>

                <Text
                  style={
                    styles.location
                  }
                >
                  Kucing Pedia
                </Text>

                <Text
                  style={
                    styles.title
                  }
                >
                  Welcome{' '}

                  {user?.role ===
                  'admin'
                    ? 'Admin 👋'
                    : 'User 👋'}

                </Text>

              </View>

              <TouchableOpacity
                style={
                  styles.profileButton
                }
                onPress={() =>
                  setShowProfile(
                    true
                  )
                }
              >

                <Ionicons
                  name="person"
                  size={26}
                  color="white"
                />

              </TouchableOpacity>

            </View>

            <View
              style={
                styles.searchContainer
              }
            >

              <Ionicons
                name="search"
                size={22}
                color="#94a3b8"
              />

              <TextInput
                placeholder="Cari kucing..."
                placeholderTextColor="#94a3b8"
                style={
                  styles.searchInput
                }
                value={search}
                onChangeText={
                  setSearch
                }
              />

            </View>

          </LinearGradient>

          <View
            style={
              styles.whiteContainer
            }
          >

            <View
              style={
                styles.menuContainer
              }
            >

              <TouchableOpacity
                style={
                  styles.menuCard
                }
                onPress={() =>
                  router.push(
                    '/tambah'
                  )
                }
              >

                <View
                  style={
                    styles.iconCircle
                  }
                >

                  <Ionicons
                    name="add"
                    size={28}
                    color="white"
                  />

                </View>

                <Text
                  style={
                    styles.menuText
                  }
                >
                  Tambah
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                style={
                  styles.menuCard
                }
                onPress={() =>
                  router.push(
                    '/riwayat'
                  )
                }
              >

                <View
                  style={
                    styles.iconCircle
                  }
                >

                  <Ionicons
                    name="time"
                    size={28}
                    color="white"
                  />

                </View>

                <Text
                  style={
                    styles.menuText
                  }
                >
                  Riwayat
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                style={
                  styles.menuCard
                }
                onPress={async () => {

                  await AsyncStorage.removeItem(
                    'currentUser'
                  );

                  router.replace('/');

                }}
              >

                <View
                  style={
                    styles.iconCircle
                  }
                >

                  <Ionicons
                    name="log-out"
                    size={28}
                    color="white"
                  />

                </View>

                <Text
                  style={
                    styles.menuText
                  }
                >
                  Logout
                </Text>

              </TouchableOpacity>

            </View>

            <Text
              style={
                styles.sectionTitleDark
              }
            >
              Featured Cats 🐱
            </Text>

          </View>

        </View>

        {cats
          .filter((cat) =>
            cat.name
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              )
          )

          .map((cat) => (

            <View
              key={cat.id}
              style={styles.card}
            >

              <Image
                source={{
                  uri:
                    cat.image ||
                    'https://placekitten.com/500/300',
                }}
                style={
                  styles.image
                }
              />

              <View
                style={
                  styles.cardInfo
                }
              >

                <Text
                  style={
                    styles.name
                  }
                >
                  {cat.name}
                </Text>

                <Text
                  style={
                    styles.breed
                  }
                >
                  {cat.breed}
                </Text>

                <Text
                  style={
                    styles.price
                  }
                >
                  Rp{' '}

                  {cat.price?.toLocaleString(
                    'id-ID'
                  )}

                </Text>

                <View
                  style={
                    styles.buttonContainer
                  }
                >

                  <TouchableOpacity
                    style={
                      styles.editButton
                    }
                    onPress={() =>
                      router.push({
                        pathname:
                          '/edit',
                        params: {
                          id:
                            cat.id,
                          name:
                            cat.name,
                          breed:
                            cat.breed,
                          image:
                            cat.image,
                          price:
                            cat.price,
                        },
                      })
                    }
                  >

                    <Ionicons
                      name="create"
                      size={16}
                      color="white"
                    />

                    <Text
                      style={
                        styles.buttonText
                      }
                    >
                      Edit
                    </Text>

                  </TouchableOpacity>

                  <TouchableOpacity
                    style={
                      styles.deleteButton
                    }
                    onPress={() =>
                      hapusKucing(
                        cat.id
                      )
                    }
                  >

                    <Ionicons
                      name="trash"
                      size={16}
                      color="white"
                    />

                    <Text
                      style={
                        styles.buttonText
                      }
                    >
                      Hapus
                    </Text>

                  </TouchableOpacity>

                </View>

              </View>

            </View>

          ))}

      </ScrollView>

    </View>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:'#f8fafc'
},

topContainer:{
marginBottom:20
},

headerBackground:{
paddingTop:70,
paddingBottom:90,
borderBottomLeftRadius:35,
borderBottomRightRadius:35
},

whiteContainer:{
backgroundColor:'#f8fafc',
marginTop:-55,
borderTopLeftRadius:35,
borderTopRightRadius:35,
paddingTop:25,
paddingBottom:10
},

header:{
paddingHorizontal:20,
flexDirection:'row',
justifyContent:'space-between',
alignItems:'center'
},

location:{
color:'#dbeafe',
fontSize:16
},

title:{
color:'white',
fontSize:30,
fontWeight:'bold',
marginTop:5
},

profileButton:{
width:55,
height:55,
borderRadius:30,
backgroundColor:'rgba(255,255,255,0.2)',
justifyContent:'center',
alignItems:'center'
},

searchContainer:{
backgroundColor:'white',
marginHorizontal:20,
marginTop:25,
borderRadius:20,
paddingHorizontal:18,
height:60,
flexDirection:'row',
alignItems:'center'
},

searchInput:{
flex:1,
marginLeft:10,
fontSize:16,
color:'#0f172a'
},

menuContainer:{
flexDirection:'row',
justifyContent:'space-between',
marginHorizontal:20
},

menuCard:{
backgroundColor:'white',
width:'31%',
borderRadius:24,
paddingVertical:22,
alignItems:'center',
elevation:5
},

iconCircle:{
width:60,
height:60,
borderRadius:30,
backgroundColor:'#00c6ff',
justifyContent:'center',
alignItems:'center'
},

menuText:{
marginTop:12,
fontWeight:'bold',
color:'#0f172a'
},

sectionTitleDark:{
color:'#0f172a',
fontSize:24,
fontWeight:'bold',
marginTop:30,
marginHorizontal:20
},

card:{
backgroundColor:'white',
marginHorizontal:20,
marginBottom:20,
borderRadius:28,
overflow:'hidden',
elevation:5
},

image:{
width:'100%',
height:220
},

cardInfo:{
padding:18
},

name:{
fontSize:24,
fontWeight:'bold',
color:'#0f172a'
},

breed:{
color:'#64748b',
fontSize:17,
marginTop:5
},

price:{
fontSize:22,
fontWeight:'bold',
color:'#16a34a',
marginTop:10
},

buttonContainer:{
flexDirection:'row',
justifyContent:'space-between',
marginTop:20
},

editButton:{
backgroundColor:'#00c6ff',
width:'48%',
paddingVertical:14,
borderRadius:16,
justifyContent:'center',
alignItems:'center',
flexDirection:'row'
},

deleteButton:{
backgroundColor:'#00c6ff',
width:'48%',
paddingVertical:14,
borderRadius:16,
justifyContent:'center',
alignItems:'center',
flexDirection:'row'
},

buttonText:{
color:'white',
fontWeight:'bold',
marginLeft:8
}

});