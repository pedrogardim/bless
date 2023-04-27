import React from 'react';
import {
  MD3LightTheme as DefaultTheme,
  Provider as PaperProvider,
} from 'react-native-paper';

import { DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native';

const blessTheme = {
  myOwnProperty: true,
  colors: {
    primary: '#B53865',
    primaryContainer: '#f9aab6',
    secondary: '#F6B088',
    background: '#f5f5f5',
    secondaryContainer: '#B53865',
    outline: '#e0e0e0',
    tertiary: '#B0B0B0',
    success: '#00CC00',
  },
};

//combiner out theme with paper and navigation
const theme = {
  ...NavigationDefaultTheme,
  ...DefaultTheme,
  ...blessTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    ...DefaultTheme.colors,
    ...blessTheme.colors,
  },
};

export { theme };

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <PaperProvider theme={theme}>{children}</PaperProvider>;

export default ThemeProvider;
