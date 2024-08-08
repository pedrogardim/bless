import React from 'react';
import { Pressable, View } from 'react-native';

const Backdrop = ({ onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      className="bg-gray-4 opacity-30 h-screen w-screen absolute bottom-0 left-0 z-10"
    >
      <View className="bg-gray-4 opacity-30 h-screen w-screen absolute bottom-0 left-0 z-10" />
    </Pressable>
  );
};

export default Backdrop;
