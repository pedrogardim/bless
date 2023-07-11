import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import Button from '../../actions/Button/Button';
import Backdrop from './Backdrop';

type Cta = {
  label: string;
  onPress?: VoidFunction;
};

export interface ModalProps {
  show: boolean;
  title: string;
  text: string;
  onClose?: VoidFunction;
  closeable?: Boolean;
  ctaPrimary: Cta;
  ctaSecondary: Cta;
  style?: object[];
  className?: string;
}

const Modal: React.FC<ModalProps> = ({
  show,
  title,
  text,
  style,
  onClose,
  ctaPrimary,
  ctaSecondary,
  closeable = false,
}) => {
  if (!show) {
    return null;
  }

  return (
    <>
      <Backdrop />
      <View className="flex justify-center h-screen w-screen absolute top-0 left-0 p-8 z-20">
        <View style={style} className="flex p-6 rounded-3xl bg-background">
          {closeable && (
            <TouchableOpacity
              onPress={onClose}
              className="absolute right-4 top-4"
            >
              <Icon name="close" className="text-h3 text-gray-3" />
            </TouchableOpacity>
          )}

          <View className="flex shrink gap-y-4">
            <Text size="h4" className="font-sans-bold text-center">
              {title}
            </Text>
            <Text size="h6" className="flex text-center">
              {text}
            </Text>

            <View className="flex flex-row justify-center gap-x-4 pt-2">
              {ctaSecondary && (
                <Button
                  label={ctaSecondary.label}
                  onPress={ctaSecondary.onPress}
                  variant="secondary"
                  size="small"
                />
              )}
              {ctaPrimary && (
                <Button
                  label={ctaPrimary.label}
                  onPress={ctaPrimary.onPress}
                  variant="primary"
                  size="small"
                />
              )}
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

export default Modal;
