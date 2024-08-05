import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import UserPhoto from '../../structure/UserPhoto/UserPhoto';

import classNames from 'classnames';

export interface PhotoSelectorProps {
  images: string[];
  onItemSelect: (index: number) => void;
  onItemAdd: (index: number) => void;
  onItemDelete: (index: number) => void;
  helperText?: string | null;
  error?: boolean | null;
  className?: string;
  style?: object[];
}

const PhotoSelector: React.FC<PhotoSelectorProps> = ({
  images,
  onItemSelect,
  onItemAdd,
  onItemDelete,
  helperText,
  error,
  style
}) => {
  return (
    <View style={style}>
      <View className="flex-row flex-wrap gap-2">
        {[...images, ...Array(6 - images.length).fill(null)].map(
          (item, index) => (
            <View key={index} className="flex-1 min-w-[28%] aspect-square">
              {item ? (
                <UserPhoto
                  source={{ uri: item }}
                  // buttonIcon="delete"
                  onPress={() => onItemSelect(index)}
                  onButtonPress={() => onItemDelete(index)}
                />
              ) : (
                <TouchableOpacity
                  onPress={() => onItemAdd(index)}
                  className={classNames(
                    'h-full w-full',
                    'rounded-full',
                    'overflow-hidden',
                    'justify-center items-center',
                    !item &&
                      'bg-gray-1 border-gray-3 border-[1px] ios:border-2 ios:border-dotted',
                    error && index === 0 && 'border-danger'
                  )}
                >
                  <Icon
                    name="plus"
                    className={classNames(
                      'text-h1 text-gray-3',
                      error && index === 0 && 'text-danger'
                    )}
                  />
                </TouchableOpacity>
              )}
            </View>
          )
        )}
      </View>
      {helperText && (
        <Text
          size="h7"
          className={classNames('mt-1', 'text-gray-2', error && 'text-danger')}
        >
          {helperText}
        </Text>
      )}
    </View>
  );
};

export default PhotoSelector;
