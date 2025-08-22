import React from 'react'
import { View, Text, StyleSheet, Pressable, Linking } from 'react-native'

export default function NewsItem({ article }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{article.title}</Text>
      {!!article.description && <Text style={styles.desc}>{article.description}</Text>}
      <View style={styles.footer}>
        <Text style={styles.source}>{article.source}</Text>
        <Pressable onPress={() => Linking.openURL(article.url)}>
          <Text style={styles.link}>Read</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 12, elevation: 1, marginBottom: 10 },
  title: { fontWeight: '700', marginBottom: 6 },
  desc: { color: '#333' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  source: { color: '#666', fontSize: 12 },
  link: { color: '#0a84ff', fontWeight: '700' }
})
