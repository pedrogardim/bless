import React from 'react';
import { TouchableHighlight } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../../tailwind.config';
import Text from '../../foundation/Text/Text';
import Icon, { MaterialIconType } from '../../foundation/Icon/Icon';

import classNames from 'classnames';

export interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
    size?: 'medium' | 'small';
    disabled?: boolean;
    icon?: MaterialIconType | null;
    label: string | null;
    block?: boolean;
    onPress?: () => void;
    style?: object[];
    className?: string;
}

const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'medium',
    disabled = false,
    icon,
    label,
    block = false,
    onPress = () => { },
    style
}) => {
    const { colors } = theme.extend;

    const containedStyling = {
        primary: {
            disabled: 'bg-gray-1',
            enabled: 'bg-primary'
        },
        secondary: {
            disabled: 'bg-gray-1',
            enabled: 'bg-gray-2'
        },
        success: {
            disabled: 'bg-success-dark',
            enabled: 'bg-success'
        },
        warning: {
            disabled: 'bg-warning-dark',
            enabled: 'bg-warning'
        },
        danger: {
            disabled: 'bg-danger-dark',
            enabled: 'bg-danger'
        }
    }[variant][disabled ? 'disabled' : 'enabled'];

    const containedPaddingStyling = {
        small: {
            label: 'px-6 py-2',
            labelIcon: 'pl-6 pr-5 py-2'
        },
        medium: {
            label: 'px-9 py-3',
            labelIcon: 'pl-9 pr-7 py-3'
        }
    }[size][icon && label ? 'labelIcon' : 'label'];

    const lightColorHex =
        variant === 'primary'
            ? colors.primary['light-1']
            : variant === 'secondary'
                ? colors.gray[1]
                : colors[variant].light;

    const content = (
        <>
            <Text
                size="h5"
                bold
                className={classNames(
                    'text-white',
                    disabled && 'text-gray-2',
                    variant === 'warning' && 'text-gray-4'
                )}
            >
                {label}
            </Text>
            {icon && (
                <Icon
                    name={icon}
                    className={classNames(
                        'text-white',
                        disabled && 'text-gray-2',
                        'ml-2 text-h3',
                        variant === 'warning' && 'text-gray-4'
                    )}
                />
            )}
        </>
    );

    const buttonClassName = classNames(
        containedPaddingStyling,
        'rounded-full',
        'flex',
        'justify-center',
        'flex-row',
        'items-center',
        block && label ? 'self-stretch' : 'self-center'
    );

    const isPrimaryGradient = variant === 'primary' && !disabled;

    return (
        <TouchableHighlight
            onPress={onPress}
            disabled={disabled}
            underlayColor={lightColorHex}
            className={classNames(
                !isPrimaryGradient && containedStyling,
                !isPrimaryGradient && buttonClassName,
                isPrimaryGradient && (block && label ? 'self-stretch' : 'self-center')
            )}
            style={[
                isPrimaryGradient && { borderRadius: 9999, overflow: 'hidden' },
                style
            ]}
        >
            {isPrimaryGradient ? (
                <LinearGradient
                    colors={[colors.gradient.start, colors.gradient.end]}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    className={buttonClassName}
                >
                    {content}
                </LinearGradient>
            ) : (
                content
            )}
        </TouchableHighlight>
    );
};

export default Button;
