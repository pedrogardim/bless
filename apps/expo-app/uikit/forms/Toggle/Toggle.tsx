import React from 'react';
import { TouchableHighlight, View } from 'react-native';
import Text from '../../foundation/Text/Text';
import classNames from 'classnames';
import { theme } from '../../../tailwind.config';

export interface ToggleProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  onPress: () => void;
  style?: object[];
  className?: string;
}
const Toggle: React.FC<ToggleProps> = ({
  label,
  checked,
  disabled,
  onPress,
  style
}) => {
  const { primary, gray } = theme.extend.colors;

  const handlePress = () => {
    if (!disabled) onPress();
  };

  return (
    <View
      style={style}
      className={classNames(
        'flex-row justify-between items-center self-stretch',
        !label && 'self-start'
      )}
    >
      {label && (
        <Text size="h6" className="text-gray-4 mt-1">
          {label}
        </Text>
      )}
      <TouchableHighlight
        onPress={handlePress}
        style={[
          style,
          { backgroundColor: checked ? primary['dark-1'] + '99' : gray[1] }
        ]}
        underlayColor={gray[0]}
        className={classNames(
          // checked ? primary['dark-1'] + '99' : 'bg-gray-1',
          label && 'self-end',
          'rounded-full',
          'h-[30px] w-[50px]'
        )}
      >
        <View
          className={classNames(
            checked ? ' self-end' : 'self-start',
            disabled ? 'bg-primary-dark-1' : 'bg-primary',
            'rounded-full',
            'h-[30px] w-[30px]',
            'transition-all ease-in-out duration-500'
          )}
        />
      </TouchableHighlight>
    </View>
  );
};

export default Toggle;
