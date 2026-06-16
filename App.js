import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView
} from 'react-native';

import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function App() {

  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLocation();
  }, []);

  async function loadLocation() {
    try {

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        alert('Permissão de localização negada');
        setLoading(false);
        return;
      }

      const currentLocation =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High
        });

      const coords = {
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude
      };

      setLocation(coords);

      const reverseAddress =
        await Location.reverseGeocodeAsync(coords);

      if (reverseAddress.length > 0) {
        setAddress(reverseAddress[0]);
      }

    } catch (error) {
      console.log(error);
      alert('Erro ao obter localização');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Obtendo localização...</Text>
      </View>
    );
  }

  if (!location) {
    return (
      <View style={styles.center}>
        <Text>Não foi possível obter a localização.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01
        }}
      >
        <Marker
          coordinate={location}
          title="Minha Localização"
          description="Posição atual do usuário"
        />
      </MapView>

      <ScrollView style={styles.infoContainer}>

        <Text style={styles.title}>
          Dados de Geolocalização
        </Text>

        <Text>
          Latitude: {location.latitude}
        </Text>

        <Text>
          Longitude: {location.longitude}
        </Text>

        {address && (
          <>
            <Text style={styles.subtitle}>
              Endereço Aproximado
            </Text>

            <Text>
              Cidade: {address.city}
            </Text>

            <Text>
              Estado: {address.region}
            </Text>

            <Text>
              País: {address.country}
            </Text>

            <Text>
              Rua: {address.street}
            </Text>

            <Text>
              CEP: {address.postalCode}
            </Text>
          </>
        )}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  map: {
    flex: 2
  },

  infoContainer: {
    flex: 1,
    padding: 15
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10
  },

  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});