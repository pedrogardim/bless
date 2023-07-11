import React from 'react';
import { View, Platform } from 'react-native';
import {
  SafeAreaView,
  type SafeAreaViewProps,
} from 'react-native-safe-area-context';

export interface ContainerProps extends SafeAreaViewProps {
  safeArea?: 'all' | 'none' | 'ios' | 'android';
  style?: object[];
  className?: string;
  children?: React.ReactNode;
}

const Container: React.FC<ContainerProps> = ({
  safeArea = 'all',
  style,
  children,
  ...props
}) => {
  const isSafeArea =
    safeArea === 'all' ||
    (safeArea === 'ios' && Platform.OS === 'ios') ||
    (safeArea === 'android' && Platform.OS === 'android');

  const ViewComponent = isSafeArea ? SafeAreaView : View;

  return (
    <ViewComponent
      style={style}
      className="flex-1 bg-background p-4"
      {...props}
    >
      {children}
    </ViewComponent>
  );
};

export default Container;
