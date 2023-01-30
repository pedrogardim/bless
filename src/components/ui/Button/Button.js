import { Button } from 'react-native-paper';

import { useTheme } from 'react-native-paper';

import styles from './styles';

const CustomButton = ({ children, style, type = 'primary' }) => {
  const { colors } = useTheme();

  const attr = {
    primary: {
      mode: 'contained',
    },
    secondary: {
      mode: 'outlined',
      style: {
        borderColor: colors.primary,
      },
    },
    primaryText: {
      mode: 'text',
      color: colors.primary,
    },
    secondaryText: {
      mode: 'text',
      button: 'darkgray',
      color: 'darkgray',
      textColor: 'darkgray',

      labelStyle: {},
    },
  }[type];

  return (
    <Button
      style={{ ...styles.button, ...attr.style, ...style }}
      color={attr.color}
      mode={attr.mode}
      buttonColor={attr.buttonColor}
      textColor={attr.textColor}
      labelStyle={attr.labelStyle}
      contentStyle={{ height: '100%' }}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
