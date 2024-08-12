import * as React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { theme } from '../../../tailwind.config';
import Text from '../Text/Text';

export interface LogoProps {
  color: 'primary' | 'secondary';
  label?: boolean;
  style?: object[];
  width?: number;
  height?: number;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({
  color = 'primary',
  label = false,
  width = 113,
  height = 120,
  style
}) => {
  const { primary } = theme?.extend?.colors;
  const fill = color === 'primary' ? primary['DEFAULT'] : '#fff';
  return (
    <View style={style}>
      <Svg width={width} height={height} fill="none" viewBox="0 0 113 120">
        <Path
          opacity={0.5}
          d="M37.55 36.992v3.533h2.903v-3.533H37.55zm41.2 0v3.533h.027v34.764h16.008v-.045c10.02-.465 18.009-8.83 18.009-19.107s-7.989-18.635-18.009-19.1v-.045H78.751zm-41.81 41.83v53.163h.045c.462 10.023 8.821 18.015 19.1 18.015 10.28 0 18.639-7.992 19.1-18.015h.046V78.822H36.94z"
          fill={fill}
        />
        <Path
          d="M56.066 0c-10.28 0-18.639 7.993-19.1 18.015h-.046v18.977H18.01v.045C7.989 37.502 0 45.86 0 56.137c0 10.277 7.99 18.635 18.009 19.1v.046h57.235V36.992h-.026V18.015h-.046C74.711 7.993 66.345 0 56.066 0z"
          fill={fill}
        />
      </Svg>
      {label && (
        <Text bold className="mt-2 text-xl text-primary text-center">
          Bless
        </Text>
      )}
    </View>
  );
};
export default Logo;
