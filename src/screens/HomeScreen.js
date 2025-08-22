import React, { useCallback } from 'react'
import { SafeAreaView, View, Text, StyleSheet, ScrollView, RefreshControl, ActivityIndicator, Pressable } from 'react-native'
import { useSettings } from '../context/SettingsContext'
import useWeather from '../hooks/useWeather'
import useNews from '../hooks/useNews'
import WeatherCard from '../components/WeatherCard'
import ForecastStrip from '../components/ForecastStrip'
import NewsItem from '../components/NewsItem'

export default function HomeScreen({ navigation }) {
  const { units, categories, country } = useSettings()
  const weather = useWeather(units)
  const news = useNews({
    currentTemp: weather.current?.temp,
    units,
    categories,
    country
  })

  const onRefresh = useCallback(() => {
    weather.refresh()
    news.refresh()
  }, [weather, news])

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={weather.loading || news.loading} onRefresh={onRefresh} />}
      >
        <View style={styles.header}>
          <Text style={styles.h1}>Today</Text>
          <Pressable onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.settings}>Settings ⚙️</Text>
          </Pressable>
        </View>

        {weather.loading && !weather.current ? (
          <ActivityIndicator />
        ) : weather.error ? (
          <Text style={styles.error}>{weather.error}</Text>
        ) : (
          <>
            <WeatherCard current={weather.xx} units={units} />
            <ForecastStrip forecast={weather.forecast} units={units} />
          </>
        )}

        <Text style={styles.h2}>Headlines (weather-filtered)</Text>
        {news.loading && news.articles.length === 0 ? <ActivityIndicator /> : null}
        {news.error ? <Text style={styles.error}>{news.error}</Text> : null}
        {news.articles.map(a => <NewsItem key={`${a.url}`} article={a} />)}
        {(!news.loading && news.articles.length === 0) ? (
          <Text style={styles.muted}>No matching headlines right now. Try changing categories.</Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f2f2f7' },
  container: { padding: 16, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  h1: { fontSize: 28, fontWeight: '800' },
  h2: { marginTop: 8, marginBottom: 8, fontSize: 18, fontWeight: '700' },
  settings: { color: '#0a84ff', fontWeight: '700' },
  error: { color: '#b00020', marginBottom: 8 },
  muted: { color: '#666' }
})
