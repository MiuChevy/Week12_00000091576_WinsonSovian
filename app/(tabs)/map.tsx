import React, { useState, useEffect } from 'react'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import * as Location from 'expo-location'

export default function MapScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== 'granted') {
          setErrorMsg('Permission to access location was denied')
          setLoading(false)
          return
        }

        const currentLocation = await Location.getCurrentPositionAsync({})
        setLocation(currentLocation)
      } catch (error) {
        setErrorMsg('Failed to get current location')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const getAddress = async (latitude: number, longitude: number) => {
    try {
      const addresses = await Location.reverseGeocodeAsync({ latitude, longitude })
      if (addresses.length > 0) {
        const addr = addresses[0]
        return `${addr.street || ''}, ${addr.district || ''}, ${addr.city || ''}`
      }
    } catch (error) {
      console.log('Reverse geocode failed')
    }
    return 'Location details unavailable'
  }

  const handleMarkerPress = async (e: any) => {
    const { coordinate } = e.nativeEvent
    const address = await getAddress(coordinate.latitude, coordinate.longitude)
    Alert.alert('Your Location', address)
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4A90E2" />
          <Text style={styles.loadingText}>Getting your location...</Text>
        </View>
      </SafeAreaView>
    )
  }

  if (errorMsg) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errorMsg}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setLoading(true)
              setErrorMsg(null)
            }}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Location</Text>
      </View>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: location?.coords.latitude || -6.2088,
          longitude: location?.coords.longitude || 106.8456,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        <Marker
          coordinate={{
            latitude: location?.coords.latitude || -6.2088,
            longitude: location?.coords.longitude || 106.8456,
          }}
          title="You are here"
          description="Current location"
          onPress={handleMarkerPress}
        />
      </MapView>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Location Info</Text>
        <Text style={styles.infoText}>
          Latitude: {location?.coords.latitude.toFixed(6)}
        </Text>
        <Text style={styles.infoText}>
          Longitude: {location?.coords.longitude.toFixed(6)}
        </Text>
        <Text style={styles.infoText}>
          Accuracy: {location?.coords.accuracy?.toFixed(0)}m
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4A90E2',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
})