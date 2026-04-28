import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from './src/context/AppContext';
import { MainNavigator } from './src/navigation/MainNavigator';

export default function App() {
  return (
    <AppProvider>
      <StatusBar style="auto" />
      <MainNavigator />
    </AppProvider>
  );
}
