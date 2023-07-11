import React from 'react';
import { View } from 'react-native';
import Tag from '../Tag/Tag';
import classNames from 'classnames';

type Option = {
  label: string;
  value: string;
};

export interface TagCloudProps {
  options: Option[];
  selection?: string[];
  onSelect?: (value: string, index: number) => void;
  className?: string;
  style?: object[];
}

const TagCloud: React.FC<TagCloudProps> = ({
  options,
  selection,
  onSelect,
  style,
}) => {
  return (
    <View style={style} className={classNames('flex flex-row flex-wrap')}>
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
  );
};

export default TagCloud;
