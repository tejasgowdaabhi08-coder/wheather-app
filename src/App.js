import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { SettingsProvider } from './context/SettingsContext'
import AppNavigator from './navigation/AppNavigator'

export default function App() {
  return (
    <SettingsProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SettingsProvider>
  )
}
