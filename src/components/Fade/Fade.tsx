import React, { useRef, useEffect } from 'react';
import { Animated } from 'react-native';
import type { PropsWithChildren } from 'react';
import type { ViewStyle } from 'react-native';

type FadeProps = PropsWithChildren<{
  style: ViewStyle;
  duration?: number;
  open: boolean;
}>;

const Fade: React.FC<FadeProps> = ({
  children,
  style,
  duration = 200,
  open,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: open ? 1 : 0,
      duration: duration,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim, duration, open]);

  return (
    <Animated.View
      pointerEvents={!open ? 'none' : 'auto'}
      style={{
        ...style,
        opacity: fadeAnim,
      }}
    >
      {children}
    </Animated.View>
  );
};

export default Fade;
