import React from 'react';
import { View, TouchableOpacity, Modal as RNModal } from 'react-native';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import Button from '../../actions/Button/Button';
import Backdrop from './Backdrop';

type Cta = {
  label?: string;
  onPress?: VoidFunction;
};

export interface ModalProps {
  show: boolean;
  title: string;
  text?: string;
  children?: JSX.Element | JSX.Element[];
  onClose?: VoidFunction;
  closeable?: boolean;
  ctaPrimary?: Cta;
  ctaSecondary?: Cta;
  variant?: 'primary' | 'warning' | 'danger';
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
  variant = 'primary',
  closeable = false,
  children
}) => {
  if (!show) {
    return null;
  }

  return (
    <RNModal visible={show} animationType="fade" transparent>
      <Backdrop onPress={onClose} />
      <View style={style} className="flex justify-center m-auto z-20 px-4">
        <View className="flex p-6 rounded-3xl bg-background">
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
            {children && children}
            {text && (
              <Text size="h6" className="flex text-center">
                {text}
              </Text>
            )}

            <View className="flex flex-row justify-center gap-x-4 pt-2">
              {ctaSecondary?.label && (
                <Button
                  label={ctaSecondary.label}
                  onPress={ctaSecondary.onPress}
                  variant="secondary"
                  size="small"
                />
              )}
              {ctaPrimary?.label && (
                <Button
                  label={ctaPrimary.label}
                  onPress={ctaPrimary.onPress}
                  variant={variant}
                  size="small"
                />
              )}
            </View>
          </View>
        </View>
      </View>
    </RNModal>
  );
};

export default Modal;
