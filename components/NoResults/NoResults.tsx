import React, { type ReactNode } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { BannerReferAFriend } from '../Banners';
import Message from './partials/Message';
import FilterButton from './partials/FilterButton';

type BottomComponentType = {
  [key in Variant]: ReactNode | null;
};

type Variant =
  | 'discover'
  | 'matches'
  | 'likesReceived'
  | 'likes'
  | 'dislikes'
  | 'chats'
  | 'feed'
  | 'myPosts';

export interface NoResultsProps {
  variant: Variant;
  className?: string;
  style?: object[];
}

const imagesVariants = {
  discover: require('assets/images/noresults-discover.jpg'),
  matches: require('assets/images/noresults-matches.jpg'),
  likesReceived: require('assets/images/noresults-receivedLikes.jpg'),
  likes: require('assets/images/noresults-likes.jpg'),
  dislikes: require('assets/images/noresults-dislikes.jpg'),
  chats: require('assets/images/noresults-chats.jpg'),
  feed: require('assets/images/onboarding-image3.jpg'),
  myPosts: require('assets/images/noresults-myposts.jpg')
};

const bottomComponent: BottomComponentType = {
  discover: <FilterButton />,
  matches: <BannerReferAFriend />,
  likesReceived: <BannerReferAFriend />,
  likes: <BannerReferAFriend />,
  dislikes: <BannerReferAFriend />,
  feed: <BannerReferAFriend />,
  chats: null,
  myPosts: null
};

const NoResults: React.FC<NoResultsProps> = ({ style, variant }) => {
  const { t } = useTranslation();

  return (
    <View style={style} className="flex-1 items-center justify-center mt-4">
      <Message
        imgSource={imagesVariants[variant]}
        title={t(`noResults.${variant}.title`) as string}
        text={t(`noResults.${variant}.text`) as string}
        className="mb-6"
      />
      {bottomComponent[variant]}
    </View>
  );
};

export default NoResults;
