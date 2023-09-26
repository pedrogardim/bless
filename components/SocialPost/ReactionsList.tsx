import React, { useState, useEffect } from 'react';
import { View, Animated, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Text, UserPhoto } from 'uikit';
import { UserReaction } from 'types/posts';
import { reactionTypes } from './AddReaction';

interface ReactionsListProps {
  isOpen: boolean;
  postReactions: { [key: string]: UserReaction };
}

const ReactionsList: React.FC<ReactionsListProps> = ({
  isOpen,
  postReactions
}) => {
  const router = useRouter();

  const [animatedValue] = useState(new Animated.Value(0));

  const handleUserPress = (userId: string) => {
    router.push({
      pathname: '/modal/userprofile',
      params: { userProfileId: userId }
    });
  };

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isOpen ? 1 : 0, // the final position on the screen (measured in pixels)
      duration: 200, // duration of the animation
      useNativeDriver: false
    }).start();
  }, [isOpen]);

  const heightInterpolation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 144]
  });

  const marginInterpolation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 16]
  });

  return (
    <Animated.View
      className="bg-gray-1 py-2 px-3 rounded-2xl self-stretch justify-between overflow-hidden"
      style={{
        height: heightInterpolation,
        opacity: animatedValue,
        marginTop: marginInterpolation
      }}
    >
      {Object.values(reactionTypes).map(reactionType => (
        <View
          key={reactionType.type}
          className="w-full flex-row gap-x-2 flex-1 items-center"
        >
          <Text size="h3">{reactionType.emoji}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            className="w-full flex-row gap-x-2"
            contentContainerStyle={{
              flexDirection: 'row',
              alignItems: 'center',
              rowGap: 4
            }}
          >
            {Object.entries(postReactions)
              .filter(reaction => reaction[1].type === reactionType.type)
              .map(reaction => (
                <UserPhoto
                  key={reaction[0]}
                  className="w-8 h-8"
                  source={{ uri: reaction[1].profileImage }}
                  onPress={() => handleUserPress(reaction[0])}
                />
              ))}
          </ScrollView>
        </View>
      ))}
    </Animated.View>
  );
};

export default ReactionsList;
