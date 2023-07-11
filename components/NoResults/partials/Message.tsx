import React from 'react';
import { View, ImageSourcePropType } from 'react-native';
import { Text, Image } from 'uikit';

export interface ImageTextProps {
  title?: string;
  text?: string;
  imgSource: ImageSourcePropType;
  className?: string;
  style?: object[];
}

const ImageText: React.FC<ImageTextProps> = ({
  style,
  title,
  text,
  imgSource,
}) => {
  return (
    <View style={style} className="items-center">
      <Image
        source={imgSource}
        className="w-[210] h-[210] object-contain rounded-full -mb-8 opacity-60"
      />
      <View className="self-center gap-y-4 px-8">
        <Text size="h4" bold className="text-center">
          {title}
        </Text>
        <Text size="h6" className="text-center text-gray-3">
          {text}
        </Text>
      </View>
    </View>
  );
};

export default ImageText;
