import React from 'react'
import { View, Text, Image, StyleSheet } from 'react-native'
import { toDisplayTemp } from '../utils/units'

export default function WeatherCard({ current, units }) {
  if (!current) return null
  const iconUri = `https://openweathermap.org/img/wn/${current.icon}@2x.png`
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image source={{ uri: iconUri }} style={styles.icon} />
        <View style={{ flex: 1 }}>
          <Text style={styles.temp}>{toDisplayTemp(current.temp, units)}</Text>
          <Text style={styles.desc}>{current.description}</Text>
          <Text style={styles.place}>{current.city}{current.country ? `, ${current.country}` : ''}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, elevation: 2, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
  icon: { width: 64, height: 64, marginRight: 12 },
  temp: { fontSize: 28, fontWeight: '700' },
  desc: { marginTop: 2, color: '#333' },
  place: { marginTop: 2, color: '#666' }
})
