import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import classNames from 'classnames';

interface LiquidProgressProps {
  frontWaveColor: string;
  backWaveColor: string;
  fill: number;
  size: number;
}

const LiquidProgress: React.FC<LiquidProgressProps> = ({
  frontWaveColor,
  backWaveColor,
  fill,
  size,
}) => {
  const SIZE = size;
  const AnimatedSvg = Animated.createAnimatedComponent(Svg);
  const progress = useRef(new Animated.Value(0)).current;
  const fillAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(progress, {
        toValue: 2,
        duration: 5000,
        useNativeDriver: true,
      }),
      {
        resetBeforeIteration: true,
      },
    ).start();
  }, []);

  useEffect(() => {
    Animated.spring(fillAnim, {
      toValue: fill,
      useNativeDriver: true,
      tension: 20,
    }).start();
  }, [fill]);

  return (
    <View
      className={classNames(
        'overflow-hidden rounded-full',
        `w-[${size}] h-[${size}]`,
        'aspect-square',
        'bg-gray-0',
      )}
    >
      <Animated.View
        style={{
          right: '100%',
          opacity: fill == 0 ? 0 : 1,
          transform: [
            {
              translateY: fillAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [SIZE / 2, -SIZE / 2],
              }),
            },
          ],
        }}
      >
        <AnimatedSvg
          width={SIZE * 3}
          height={SIZE}
          style={{
            left: (-100 * SIZE) / 280,
            transform: [
              {
                translateX: progress.interpolate({
                  inputRange: [0, 1, 2],
                  outputRange: [0, (280 * SIZE) / 280, 0],
                  extrapolate: 'clamp',
                }),
              },
              { scale: 0.8 },
              { translateY: 7 },
            ],
          }}
          viewBox={`0 0 560 20`}
        >
          <Path
            d="M140,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C46,6.5,42,4.7,31.5,2.7C24.3,1.4,13.6-0.1,0,0c0,0,0,0,0,0l0,20H140z"
            fill={backWaveColor}
          ></Path>
          <Path
            d="M140,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C234,6.5,238,4.7,248.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H140z"
            fill={backWaveColor}
          ></Path>
          <Path
            d="M420,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C326,6.5,322,4.7,311.5,2.7C304.3,1.4,293.6-0.1,280,0c0,0,0,0,0,0v20H420z"
            fill={backWaveColor}
          ></Path>
          <Path
            d="M420,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C514,6.5,518,4.7,528.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H420z"
            fill={backWaveColor}
          ></Path>
        </AnimatedSvg>
        <AnimatedSvg
          width={SIZE * 3}
          height={SIZE}
          style={{
            left: (300 * SIZE) / 280,
            transform: [
              {
                translateX: progress.interpolate({
                  inputRange: [0, 1, 2],
                  outputRange: [0, (-600 * SIZE) / 280, 0],
                  extrapolate: 'clamp',
                }),
              },
              { scale: 1.2 },
            ],
            backgroundColor: 'transparent',
            position: 'absolute',
          }}
          viewBox={`0 0 560 20`}
        >
          <Path
            d="M420,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C514,6.5,518,4.7,528.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H420z"
            fill={frontWaveColor}
          ></Path>
          <Path
            d="M420,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C326,6.5,322,4.7,311.5,2.7C304.3,1.4,293.6-0.1,280,0c0,0,0,0,0,0v20H420z"
            fill={frontWaveColor}
          ></Path>
          <Path
            d="M140,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C234,6.5,238,4.7,248.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H140z"
            fill={frontWaveColor}
          ></Path>
          <Path
            d="M140,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C46,6.5,42,4.7,31.5,2.7C24.3,1.4,13.6-0.1,0,0c0,0,0,0,0,0l0,20H140z"
            fill={frontWaveColor}
          ></Path>
        </AnimatedSvg>
        <AnimatedSvg
          width={SIZE * 3}
          height={SIZE * 2}
          style={{
            transform: [{ translateY: (SIZE / 280) * -110 }, { scale: 1 }],
            backgroundColor: 'transparent',
            position: 'absolute',
          }}
          viewBox={`0 0 560 20`}
        >
          <Rect width={`180%`} height={`180%`} fill={frontWaveColor} />
        </AnimatedSvg>
      </Animated.View>
    </View>
  );
};

export default LiquidProgress;
