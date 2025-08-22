import React from 'react'
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native'
import { useSettings } from '../context/SettingsContext'

const ALL_CATEGORIES = ['general','business','entertainment','health','science','sports','technology']

export default function SettingsScreen() {
  const { units, setUnits, categories, toggleCategory, country, setCountry } = useSettings()

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.section}>Temperature Units</Text>
      <View style={styles.row}>
        <Pressable onPress={() => setUnits('metric')} style={[styles.chip, units === 'metric' && styles.chipActive]}>
          <Text style={[styles.chipText, units === 'metric' && styles.chipTextActive]}>Celsius (°C)</Text>
        </Pressable>
        <Pressable onPress={() => setUnits('imperial')} style={[styles.chip, units === 'imperial' && styles.chipActive]}>
          <Text style={[styles.chipText, units === 'imperial' && styles.chipTextActive]}>Fahrenheit (°F)</Text>
        </Pressable>
      </View>

      <Text style={styles.section}>News Categories</Text>
      <View style={styles.rowWrap}>
        {ALL_CATEGORIES.map(cat => {
          const on = categories.includes(cat)
          return (
            <Pressable key={cat} onPress={() => toggleCategory(cat)} style={[styles.chip, on && styles.chipActive]}>
              <Text style={[styles.chipText, on && styles.chipTextActive]}>{cat}</Text>
            </Pressable>
          )
        })}
      </View>

      <Text style={styles.section}>Country (ISO-2)</Text>
      <View style={styles.row}>
        {['in','us','gb','au','ca'].map(c => (
          <Pressable key={c} onPress={() => setCountry(c)} style={[styles.chip, country === c && styles.chipActive]}>
            <Text style={[styles.chipText, country === c && styles.chipTextActive]}>{c.toUpperCase()}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  section: { fontSize: 18, fontWeight: '700', marginTop: 8, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#eee' },
  chipActive: { backgroundColor: '#0a84ff22', borderWidth: 1, borderColor: '#0a84ff' },
  chipText: { color: '#333' },
  chipTextActive: { color: '#0a84ff', fontWeight: '700' }
})
