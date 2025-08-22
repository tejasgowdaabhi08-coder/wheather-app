import React from 'react'
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native'
import { toDisplayTemp } from '../utils/units'

export default function ForecastStrip({ forecast, units }) {
  if (!forecast || forecast.length === 0) return null
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>5-day forecast</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {forecast.map(day => (
          <View key={day.date} style={styles.item}>
            <Text style={styles.date}>{day.date}</Text>
            <Image source={{ uri: `https://openweathermap.org/img/wn/${day.icon}.png` }} style={styles.icon} />
            <Text style={styles.temp}>
              {toDisplayTemp(day.tempMax, units)} / {toDisplayTemp(day.tempMin, units)}
            </Text>
            <Text style={styles.desc} numberOfLines={1}>{day.description}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: '#fff', padding: 12, borderRadius: 12, elevation: 2, marginBottom: 12 },
  title: { fontWeight: '600', marginBottom: 8 },
  item: { width: 120, marginRight: 10, padding: 8, alignItems: 'center', borderRadius: 10, backgroundColor: '#f8f8f8' },
  date: { fontSize: 12, color: '#555' },
  icon: { width: 40, height: 40, marginVertical: 6 },
  temp: { fontWeight: '600' },
  desc: { fontSize: 12, color: '#444' }
})
