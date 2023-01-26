import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppContent from './src/AppContent';
import ThemeProvider from './src/theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StoreProvider } from './src/store';
import './src/translations';

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <StoreProvider>
          <NavigationContainer>
            <AppContent />
          </NavigationContainer>
        </StoreProvider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
