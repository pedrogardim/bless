import React, { useState, useEffect } from 'react';
import { TouchableOpacity, Animated } from 'react-native';
import { Text } from 'uikit';
import { UserReaction } from 'types/posts';

interface AddReactionProps {
  isOpen: boolean;
  onClose: () => void;
  onReaction: (type: UserReaction['type']) => void;
}

export const reactionTypes: UserReaction[] = [
  { type: 'like', emoji: '👍' },
  { type: 'smile', emoji: '😊' },
  { type: 'love', emoji: '❤️' }
];

const AddReaction: React.FC<AddReactionProps> = ({
  isOpen,
  onClose,
  onReaction
}) => {
  const [animatedValue] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isOpen ? 1 : 0, // the final position on the screen (measured in pixels)
      duration: 200, // duration of the animation
      useNativeDriver: false
    }).start();
  }, [isOpen]);

  const widthInterpolation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 128]
  });

  const handleReaction = (reactionType: UserReaction['type']) => {
    onReaction(reactionType);
    onClose();
  };

  return (
    <Animated.View
      className="absolute flex-row justify-between bg-gray-1 py-2 px-3 rounded-2xl z-10 top-14 left-4"
      style={{ width: widthInterpolation, opacity: animatedValue }}
    >
      {reactionTypes.map(reaction => (
        <TouchableOpacity
          key={reaction.type}
          onPress={() => handleReaction(reaction.type)}
        >
          <Text size="h3">{reaction.emoji}</Text>
        </TouchableOpacity>
      ))}
    </Animated.View>
  );
};

export default AddReaction;
