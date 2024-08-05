import React from 'react';
import { TouchableOpacity } from 'react-native';
import Text from '../../foundation/Text/Text';
import classNames from 'classnames';

export interface TagProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  className?: string;
  style?: object[];
}

const Tag: React.FC<TagProps> = ({ label, selected, onPress, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress && onPress}
      disabled={!onPress}
      style={style}
      className={classNames(
        'border',
        selected ? 'border-gray-2 bg-gray-2' : 'border-gray-3',
        'rounded-full',
        'self-start',
        'py-1 px-2',
        label === '+' && 'bg-warning border-warning px-6'
      )}
    >
      <Text
        size="h7"
        className={classNames(
          selected ? 'text-white' : 'text-gray-3',
          label === '+' && 'text-background'
        )}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default Tag;
