import React from 'react';
import { View } from 'react-native';
import Tag from '../Tag/Tag';
import classNames from 'classnames';
import { Text } from 'uikit/foundation';

type Option = {
  label: string;
  value: string;
};

export interface TagCloudProps {
  options: Option[];
  selection?: string[];
  onSelect?: (value: string, index: number) => void;
  label?: string;
  className?: string;
  style?: object[];
}

const TagCloud: React.FC<TagCloudProps> = ({
  options,
  selection,
  onSelect,
  label,
  style
}) => {
  return (
    <View style={style}>
      {label && (
        <Text size="h6" className="text-gray-4 mb-1">
          {label}
        </Text>
      )}
      <View className={classNames('flex flex-row flex-wrap')}>
        {options.map((item: Option, index: number) => (
          <Tag
            key={index}
            label={item.label}
            onPress={onSelect ? () => onSelect(item.value, index) : undefined}
            selected={selection && selection.includes(item.value)}
            className={classNames('m-1')}
          />
        ))}
      </View>
    </View>
  );
};

export default TagCloud;
