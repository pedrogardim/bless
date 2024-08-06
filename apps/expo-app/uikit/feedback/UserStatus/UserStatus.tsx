import React from 'react';
import { TouchableHighlight, View } from 'react-native';
import Text from '../../foundation/Text/Text';
import classNames from 'classnames';
import { theme } from '../../../tailwind.config';

export interface UserStatusProps {
  onlineLabel?: string;
  offlineLabel?: string;
  showLabel?: boolean;
  isOnline?: boolean;
  style?: object[];
  className?: string;
}
const UserStatus: React.FC<UserStatusProps> = ({
  showLabel = false,
  isOnline = true,
  onlineLabel = 'Online',
  offlineLabel = 'Offline',
  style
}) => {
  return (
    <View style={style} className={classNames('flex flex-row self-start')}>
      <View
        className={classNames(
          'self-center w-[6] h-[6] rounded-full',
          isOnline ? 'bg-success' : 'bg-danger'
        )}
      ></View>
      {showLabel && (
        <Text size="h7" className="text-gray-4 self-start ml-1">
          {isOnline ? onlineLabel : offlineLabel}
        </Text>
      )}
    </View>
  );
};

export default UserStatus;
