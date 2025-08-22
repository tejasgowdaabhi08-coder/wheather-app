import { useEffect, useState } from 'react'
import Geolocation from 'react-native-geolocation-service'
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions'
import { Platform } from 'react-native'

const OWM_API_KEY = '1eda2c623b94d3103bb20dbbbadfecaa'
const FALLBACK = { latitude: 12.9716, longitude: 77.5946 }

async function ensureLocationPermission() {
  const perm = Platform.OS === 'android'
    ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
    : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE

  const status = await check(perm)
  if (status === RESULTS.GRANTED) return true
  const r = await request(perm)
  return r === RESULTS.GRANTED
}

export default function useWeather(units) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(undefined)
  const [current, setCurrent] = useState(undefined)
  const [forecast, setForecast] = useState(undefined)

  const getLocation = async () => {
    const ok = await ensureLocationPermission()
    return new Promise((resolve) => {
      if (!ok) return resolve(FALLBACK)
      Geolocation.getCurrentPosition(
        (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        () => resolve(FALLBACK),
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
      )
    })
  }

  const fetchWeather = async () => {
    try {
      setLoading(true); setError(undefined);
      const c = await getLocation()

      const curUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${c.latitude}&lon=${c.longitude}&units=${units}&appid=${OWM_API_KEY}`
      const curRes = await fetch(curUrl)
      if (!curRes.ok) throw new Error('Weather fetch failed')
      const curJson = await curRes.json()
      console.log(curJson,"curhas----")
      setCurrent({
        temp: curJson.main?.temp,
        description: curJson.weather?.[0]?.description || '—',
        icon: curJson.weather?.[0]?.icon || '01d',
        city: curJson.name,
        country: curJson.sys?.country || '',
      })

      const fUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${c.latitude}&lon=${c.longitude}&units=${units}&appid=${OWM_API_KEY}`
      const fRes = await fetch(fUrl)
      if (!fRes.ok) throw new Error('Forecast fetch failed')
      const fJson = await fRes.json()

      const byDay = {};
      (fJson.list || []).forEach(item => {
        const date = (item.dt_txt || '').slice(0, 10)
        if (!date) return;
        const t = item.main?.temp
        const icon = item.weather?.[0]?.icon || '01d'
        const desc = item.weather?.[0]?.description || '—'
        if (!byDay[date]) byDay[date] = { min: t, max: t, icon, desc };
        byDay[date].min = Math.min(byDay[date].min, t);
        byDay[date].max = Math.max(byDay[date].max, t);
        if ((item.dt_txt || '').includes('12:00:00')) { byDay[date].icon = icon; byDay[date].desc = desc; }
      })

      const days = Object.keys(byDay).slice(0, 5).map(d => ({
        date: d,
        tempMin: byDay[d].min,
        tempMax: byDay[d].max,
        icon: byDay[d].icon,
        description: byDay[d].desc,
      }))
      setForecast(days)
    } catch (e) {
      setError(e?.message || 'Failed to load weather')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchWeather() }, [units])

  return { loading, error, current, forecast, refresh: fetchWeather }
}
