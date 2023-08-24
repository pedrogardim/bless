import React from 'react';
import {
  View,
  TouchableOpacity,
  ImageSourcePropType,
  Platform,
  ImageURISource
} from 'react-native';
import classNames from 'classnames';
import Image from '../Image/Image';
import Text from '../../foundation/Text/Text';
import ButtonIcon from '../../actions/ButtonIcon/ButtonIcon';
import Icon from '../../foundation/Icon/Icon';
import UserStatus from '../../feedback/UserStatus/UserStatus';

export interface UserPhotoProps {
  source: ImageSourcePropType | ImageURISource;
  label?: string;
  loadResolution?: 'sm' | 'md';
  isOnline?: undefined | true | false;
  instantConnect?: boolean;
  blur?: boolean;
  buttonIcon?: 'undo' | 'edit' | 'delete';
  onPress?: VoidFunction;
  onButtonPress?: VoidFunction;
  style?: object[];
  className?: string;
}

const UserPhoto: React.FC<UserPhotoProps> = ({
  source,
  label,
  loadResolution,
  isOnline = undefined,
  instantConnect = false,
  blur = false,
  buttonIcon,
  onPress,
  onButtonPress,
  style
}) => {
  const buttonProps = {
    edit: {
      icon: 'pencil',
      variant: 'primary'
    },
    delete: {
      icon: 'delete',
      variant: 'primary'
    },
    undo: {
      icon: 'undo-variant',
      variant: 'tertiary'
    }
  }[buttonIcon as string];

  const blurAmount = Platform.OS === 'ios' ? 9 : 15;

  const sourceUri = source as ImageURISource;

  //temporary workaround to avoid error on test unsplash images
  const imageSource =
    loadResolution && sourceUri.uri?.includes('storage.googleapis.com')
      ? {
          uri: sourceUri.uri.replace('.jpg', '') + `-${loadResolution}.jpg`
        }
      : source;

  return (
    <TouchableOpacity
      style={style}
      className={classNames('items-center')}
      onPress={onPress}
      activeOpacity={0.5}
    >
      <View className={classNames('w-full')}>
        <Image
          source={imageSource}
          blurRadius={blur ? blurAmount : undefined}
          className={classNames('rounded-full aspect-square')}
        />
        {buttonIcon && (
          <ButtonIcon
            icon="undo"
            size="small"
            className="absolute bottom-0 right-0"
            onPress={onButtonPress}
            {...buttonProps}
          />
        )}
      </View>
      {label && (
        <Text size="h6" className="text-gray-3 mt-[6] text-center">
          {label}
          {instantConnect && (
            <Icon name="lightning-bolt" className="text-h5 text-success" />
          )}
          {isOnline !== undefined && (
            <UserStatus isOnline={isOnline} className="pl-1 pb-[3]" />
          )}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default UserPhoto;
