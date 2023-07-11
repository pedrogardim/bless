import React from 'react';
import { View } from 'react-native';
import classNames from 'classnames';

const Backdrop = () => {
  return (
    <View className="bg-white opacity-30 h-screen w-screen absolute bottom-0 left-0 z-10" />
  );
};

export default Backdrop;
