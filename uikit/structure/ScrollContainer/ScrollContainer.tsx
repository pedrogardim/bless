import React from 'react';
import { ScrollView, ScrollViewProps } from 'react-native';

export interface ScrollContainerProps extends ScrollViewProps {
  style?: object[];
  className?: string;
  children: React.ReactNode;
}

const ScrollContainer: React.FC<ScrollContainerProps> = ({
  style,
  children,
  ...props
}) => {
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={style}
      {...props}
    >
      {children}
    </ScrollView>
  );
};

export default ScrollContainer;
