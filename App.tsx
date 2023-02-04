import * as React from 'react';
import AppContent from './src/AppContent';
import ThemeProvider from './src/ui/ThemeProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StoreProvider } from './src/store/store';
import './src/translations';

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <StoreProvider>
          <AppContent />
        </StoreProvider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
