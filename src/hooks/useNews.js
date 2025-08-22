import { useEffect, useState } from 'react'
import { buildNewsQuery, filterArticlesByKeywords, moodToKeywords, temperatureToMood } from '../utils/filtering'

const NEWS_API_KEY = 'bc5572b21e4c4be784f20be7965449fc'


export default function useNews({ currentTemp, units, categories, country }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(undefined)
  const [articles, setArticles] = useState([])

  const fetchNews = async () => {
    if (currentTemp == null) { setArticles([]); setLoading(false); return }

    setLoading(true); setError(undefined)
    try {
      const mood = temperatureToMood(currentTemp, units)
      const keywords = moodToKeywords(mood)
      const q = buildNewsQuery(keywords)

      const reqs = (categories.length ? categories : ['general']).map(cat =>
        fetch(`https://newsapi.org/v2/top-headlines?country=${country}&category=${cat}&apiKey=${NEWS_API_KEY}`
        ).then(r => r.ok ? r.json() : Promise.reject(new Error('News fetch failed')))
      )

      const results = await Promise.allSettled(reqs)
      const merged = results
        .filter(r => r.status === 'fulfilled')
        .flatMap(r => r.value.articles || [])
        .map(a => ({
          title: a.title,
          description: a.description,
          url: a.url,
          source: a.source?.name || '',
          publishedAt: a.publishedAt
        }))

      const filtered = merged.filter(a =>
        filterArticlesByKeywords(`${a.title} ${a.description || ''}`, keywords)
      )

      filtered.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
      setArticles(filtered)
    } catch (e) {
      setError(e?.message || 'Failed to load news')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchNews()}, [currentTemp, units, categories.join(','), country])

  return { loading, error, articles, refresh: fetchNews }
}
