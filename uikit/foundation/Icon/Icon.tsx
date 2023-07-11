import React from 'react';
//@ts-ignore
import IconComponent from 'react-native-vector-icons/MaterialCommunityIcons';

export interface IconProps {
  name: string;
  style?: object[];
  className?: string;
  onPress?: VoidFunction;
}

const Icon: React.FC<IconProps> = ({ style, name, onPress }) => {
  const defaultStyles = {
    fontSize: 24,
    color: 'white',
  };
  const parsedStyle = {
    ...defaultStyles,
    ...(style && (style as object[]).reduce((a, b) => ({ ...a, ...b }))),
  };

  return <IconComponent onPress={onPress} name={name} style={parsedStyle} />;
};

export default Icon;
