import {
  MD3LightTheme as DefaultTheme,
  Provider as PaperProvider,
} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  myOwnProperty: true,
  colors: {
    ...DefaultTheme.colors,
    primary: '#eb5a6d',
    background: '#fff',
    surfaceVariant: '#eb5a6d',
  },
};

export default function ThemeProvider({ children }) {
  return <PaperProvider theme={theme}>{children}</PaperProvider>;
}
