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
      className={classNames(
        'border border-gray-2',
        selected && 'bg-gray-2',
        'rounded-full',
        'self-start',
        'py-1 px-2'
      )}
      style={[style]}
    >
      <Text
        size="h7"
        className={classNames(selected ? 'text-white' : 'text-gray-3')}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default Tag;
