import React from 'react';
import { View } from 'react-native';
import { Circle } from 'react-native-progress';
import Text from '../../foundation/Text/Text';
import { theme } from '../../../tailwind.config';

export interface SpinnerProps {
  label?: string;
  size?: number;
  color?: string;
  thickness?: number;
  showBackground?: boolean;
  className?: string;
  style?: object[];
}

const Spinner = ({
  label,
  style,
  size = 64,
  color = theme.colors.primary.DEFAULT,
  thickness = 5,
  showBackground = true,
}: SpinnerProps) => {
  return (
    <>
      {showBackground && (
        <View
          style={style}
          className="absolute w-full h-full z-10 bg-black opacity-50 top-0 left-0"
        />
      )}
      <View
        style={style}
        className="absolute justify-center items-center w-full h-full z-20 top-0 left-0"
      >
        <Circle
          indeterminate
          size={size}
          color={color}
          borderWidth={thickness}
        />
        {label && <Text className="mt-4">{label}</Text>}
      </View>
    </>
  );
};

export default Spinner;
