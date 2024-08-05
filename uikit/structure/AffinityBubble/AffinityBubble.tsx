import React from 'react';
import { View } from 'react-native';
import classNames from 'classnames';
import Image from '../Image/Image';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import { theme } from '../../../tailwind.config';
//@ts-ignore
import ProgressCircle from 'react-native-progress/Circle';

export type SortMode = 'affinity' | 'distance';
export interface AffinityBubbleProps {
  item: Item;
  style?: object[];
  className?: string;
  statusMode: SortMode;
}

//TODO: use User type

type Item = {
  profile: {
    images: string[];
  };
  affinity: number;
  distance: number;
};

const AffinityBubble: React.FC<AffinityBubbleProps> = ({
  item,
  style,
  statusMode
}) => {
  const { profile, affinity, distance } = item;

  const statusIcon = statusMode === 'affinity' ? 'set-center' : 'map-marker';
  const statusLabel =
    statusMode === 'affinity'
      ? Math.round(affinity * 100)
      : `${Math.trunc(distance)}km`;

  return (
    <View
      className={classNames(
        'w-full h-full',
        'justify-center items-center',
        'rounded-full overflow-hidden'
      )}
      style={style}
    >
      <Image
        className="absolute w-full h-full"
        source={{ uri: profile?.images[0] }}
      />
      <View
        className={classNames(
          'py-1 px-2 bottom-4 absolute',
          'bg-[#00000060] rounded-2xl overflow-hidden',
          'flex-row'
        )}
      >
        <Icon name={statusIcon} />
        <Text className="text-white text-h4 ml-1">{statusLabel}</Text>
      </View>
      <ProgressCircle
        size={200}
        color={theme?.colors?.primary.DEFAULT + 'b0'}
        progress={affinity}
        className="w-full h-full absolute"
        thickness={6}
        borderWidth={0}
        strokeCap="round"
      />
    </View>
  );
};

export default AffinityBubble;
