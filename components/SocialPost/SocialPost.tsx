import moment from 'moment';
import React, { useEffect, useState } from 'react';
import {
  View,
  Image as RNImage,
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback
} from 'react-native';
import { ButtonIcon, UserBadge, Tag, Text, Image, UserPhoto } from 'uikit';

import { SocialPost as SocialPostType } from 'types/posts';
import { useTranslation } from 'react-i18next';
import { isUserGold } from 'utils/planUtils';

import AddReaction from './AddReaction';
import ReactionsList from './ReactionsList';

interface SocialPostProps {
  postData: SocialPostType;
}

const SocialPost: React.FC<SocialPostProps> = ({ postData }) => {
  const { t } = useTranslation();
  const [imageHeight, setImageHeight] = useState<number>(
    (Dimensions.get('window').width * 9) / 16
  );
  const [isAddReactionsOpen, setIsAddReactionsOpen] = useState(false);
  const [isReactionsListOpen, setIsReactionsListOpen] = useState(false);

  const { imageUrl, userData, category, caption, createdAt, reactions } =
    postData;

  const dateString = moment(createdAt).fromNow();

  useEffect(() => {
    RNImage.getSize(imageUrl, (width: number, height: number) => {
      setImageHeight((height / width) * (Dimensions.get('window').width - 32));
    });
  }, [imageUrl]);

  return (
    <TouchableWithoutFeedback onPress={() => setIsAddReactionsOpen(false)}>
      <View className="flex-1 overflow-visible mb-6">
        <View className="h-8 z-10 flex-row items-center px-2">
          <UserPhoto
            className="h-12 w-12 border-background border-8 rounded-full"
            source={{ uri: userData.profileImage }}
          />
          <Text size="h6" bold>
            {userData.name}
          </Text>
          {isUserGold(userData) && (
            <UserBadge className="ml-1" width={14} height={14} />
          )}
          <Tag className="ml-auto" label={t(`MyInterests.${category}`)} />
        </View>
        <Image
          className="rounded-[16px]"
          source={{ uri: imageUrl }}
          style={{ height: imageHeight }}
        />
        <View className="h-16 z-10 flex-row items-center px-4 overflow-visible -mt-6 -mb-2">
          <AddReaction
            isOpen={isAddReactionsOpen}
            onClose={() => setIsAddReactionsOpen(false)}
            onReaction={type => console.log('TODO: Add reaction', type)}
          />
          <ButtonIcon
            className="p-2 bg-background border-0 text-gray-2 font-h6"
            icon="emoticon-happy-outline"
            variant="secondary"
            onPress={() => setIsAddReactionsOpen(p => !p)}
          />
          <ButtonIcon
            className="p-2 bg-background border-0 ml-2"
            icon="lightning-bolt"
            variant="secondary"
          />
          <ButtonIcon
            className="ml-auto p-2 bg-background border-0"
            icon="share-variant"
            variant="secondary"
          />
        </View>
        <Text size="h6" numberOfLines={4}>
          {caption}
        </Text>
        <View className="flex-row mt-2">
          {reactions && (
            <TouchableOpacity
              className="mr-auto flex-row items-center"
              onPress={() => setIsReactionsListOpen(p => !p)}
            >
              {Object.keys(reactions)
                .slice(0, 3)
                .map(reaction => (
                  <UserPhoto
                    key={reaction}
                    onPress={() => setIsReactionsListOpen(p => !p)}
                    className="h-5 w-5 ml-1"
                    source={{ uri: reactions[reaction].profileImage }}
                  />
                ))}
              <Text className="ml-1 text-gray-2">{`+${
                Object.keys(reactions).length - 3
              }`}</Text>
            </TouchableOpacity>
          )}
          <Text className="text-gray-2">
            {dateString.charAt(0).toUpperCase() + dateString.slice(1)}
          </Text>
        </View>
        <ReactionsList isOpen={isReactionsListOpen} postReactions={reactions} />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default SocialPost;
