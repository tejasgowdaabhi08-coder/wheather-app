import React, { createContext, useContext, useMemo, useState } from 'react'
import Config from 'react-native-config'

const defaultCategories = ['general', 'technology', 'sports']
const DEFAULT_COUNTRY = Config.DEFAULT_COUNTRY || 'in'

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [units, setUnits] = useState('metric')
  const [categories, setCategories] = useState(defaultCategories)
  const [country, setCountry] = useState(DEFAULT_COUNTRY)

  const toggleCategory = (c) => {
    setCategories(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])
  }

  const value = useMemo(() => ({
    units, setUnits, categories, toggleCategory, country, setCountry,
  }), [units, categories, country])

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
