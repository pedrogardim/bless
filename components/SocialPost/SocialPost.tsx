import React, { useEffect, useState } from 'react';
import {
  View,
  Image as RNImage,
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback
} from 'react-native';
import { useRouter } from 'expo-router';
import moment from 'moment';
import { ButtonIcon, UserBadge, Tag, Text, Image, UserPhoto } from 'uikit';

import { SocialPost as SocialPostType, UserReaction } from 'types/posts';
import { useTranslation } from 'react-i18next';
import { isUserGold } from 'utils/planUtils';

import AddReaction from './AddReaction';
import ReactionsList from './ReactionsList';
import { useSelector } from 'react-redux';
import classNames from 'classnames';
import {
  useDeletePostMutation,
  useLazyGetMyFeedQuery,
  useLazyGetMyPostsQuery,
  useToggleReactionMutation
} from 'store/postsApi';
import useModal from 'hooks/useModal';

interface SocialPostProps {
  postData: SocialPostType;
}

const SocialPost: React.FC<SocialPostProps> = ({ postData }) => {
  const router = useRouter();
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);
  const [toggleReaction] = useToggleReactionMutation();

  const [imageHeight, setImageHeight] = useState<number>(
    (Dimensions.get('window').width * 9) / 16
  );
  const [isAddReactionsOpen, setIsAddReactionsOpen] = useState(false);
  const [isReactionsListOpen, setIsReactionsListOpen] = useState(false);
  const [reactions, setReactions] = useState(postData.reactions);

  const [deletePost] = useDeletePostMutation();
  const [refetchMyPosts] = useLazyGetMyPostsQuery();
  const [refetchFeed] = useLazyGetMyFeedQuery();

  const { showModal } = useModal();

  const { imageUrl, userData, category, caption, createdAt, userId } = postData;

  const dateString = moment(createdAt).fromNow();

  const isFromUser = appUser._id === userId;

  const addReaction = async (type: UserReaction['type']) => {
    //update locally
    setReactions(prev => {
      let newReactions = [...prev];
      const userReactionIndex = prev.findIndex(r => r.userId === appUser._id);
      const userReaction = prev[userReactionIndex];
      if (!userReaction) {
        newReactions.push({
          userId: appUser._id,
          profileImage: appUser.profile.images[0],
          type
        });
      } else if (userReaction.type === type) {
        newReactions = newReactions.filter(r => r.userId !== appUser._id);
      } else {
        newReactions[userReactionIndex].type = type;
      }
      return newReactions;
    });

    //update request
    await toggleReaction({
      reaction: type,
      postId: postData._id,
      userId: appUser._id
    });
  };

  const removePost = async () => {
    await deletePost(postData._id);
    await refetchMyPosts(appUser._id);
    await refetchFeed(appUser._id);
  };

  const showDeletePostModal = () => {
    showModal({
      show: true,
      title: t('social.deletePostModal.title'),
      text: t('social.deletePostModal.text'),
      variant: 'danger',
      ctaPrimary: {
        label: t('ui.delete'),
        onPress: removePost
      },
      ctaSecondary: {
        label: t('ui.cancel')
      }
    });
  };

  useEffect(() => {
    setReactions(postData.reactions);
  }, [postData]);

  useEffect(() => {
    RNImage.getSize(imageUrl, (width: number, height: number) => {
      setImageHeight((height / width) * (Dimensions.get('window').width - 32));
    });
  }, [imageUrl]);

  return (
    <TouchableWithoutFeedback onPress={() => setIsAddReactionsOpen(false)}>
      <View className="flex-1 overflow-visible mb-4">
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
            onReaction={addReaction}
          />
          <ButtonIcon
            className="p-2 bg-background border-0 text-gray-3 font-h6"
            icon={isFromUser ? 'pencil' : 'emoticon-happy-outline'}
            variant="secondary"
            onPress={() =>
              isFromUser
                ? router.push({
                    pathname: '/settings/newpost',
                    params: {
                      postId: postData._id
                    }
                  })
                : setIsAddReactionsOpen(p => !p)
            }
          />
          {isFromUser && (
            <ButtonIcon
              className={classNames(
                'p-2 bg-background border-0 ml-2',
                isFromUser ? 'text-danger' : 'text-gray-3'
              )}
              icon={isFromUser ? 'delete' : 'lightning-bolt'}
              variant={isFromUser ? 'danger' : 'secondary'}
              onPress={showDeletePostModal}
            />
          )}
          <ButtonIcon
            className="ml-auto p-2 bg-background border-0 text-gray-3"
            icon="share-variant"
            variant="secondary"
            onPress={() => router.push('/modal/refer')}
          />
        </View>
        <Text size="h6" numberOfLines={4}>
          {caption}
        </Text>
        <View className="flex-row mt-2">
          {reactions?.length > 0 && (
            <TouchableOpacity
              className="mr-auto flex-row items-center  pr-3 py-2"
              onPress={() => setIsReactionsListOpen(p => !p)}
            >
              {reactions.slice(0, 3).map(reaction => (
                <UserPhoto
                  key={reaction.userId}
                  onPress={() => setIsReactionsListOpen(p => !p)}
                  className="h-6 w-6 ml-1"
                  source={{ uri: reaction.profileImage }}
                />
              ))}
              <Text className="ml-1 text-gray-2">
                {reactions.length > 3
                  ? `+${reactions.length - 3}`
                  : reactions.length}
              </Text>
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
