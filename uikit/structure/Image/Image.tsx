import React, { useState } from 'react';
import {
  Image as RNImage,
  View,
  ImageSourcePropType,
  ViewStyle,
} from 'react-native';
import classNames from 'classnames';
import { Skeleton } from '../Skeleton';

export interface ImageProps {
  source: ImageSourcePropType;
  blurRadius?: undefined | number;
  className?: string;
  style?: ViewStyle | ViewStyle[];
}

const Image: React.FC<ImageProps> = ({
  source,
  style,
  blurRadius = undefined,
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <View style={style} className={classNames('overflow-hidden')}>
      {!loaded && <Skeleton />}
      <RNImage
        source={source}
        onLoadEnd={() => setLoaded(true)}
        className={classNames('w-full h-full')}
        blurRadius={blurRadius}
      />
    </View>
  );
};

export default Image;
