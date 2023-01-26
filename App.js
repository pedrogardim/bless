import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppContent from './src/AppContent';

import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppContent />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
