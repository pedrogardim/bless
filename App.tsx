import React from 'react';
import AppContent from './src/AppContent';
import ThemeProvider from './src/ui/ThemeProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StoreProvider } from './src/store/store';
import './src/translations';
import { ActionSheetProvider } from '@expo/react-native-action-sheet';

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <ActionSheetProvider>
          <StoreProvider>
            <AppContent />
          </StoreProvider>
        </ActionSheetProvider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
