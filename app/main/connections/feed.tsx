import React from 'react';
import { NoResults } from 'components';
import { ScrollContainer, ButtonIcon } from 'uikit';
import { SocialPost, CustomRefreshControl } from 'components';
import { useRouter } from 'expo-router';
import { useGetMyFeedQuery } from 'store/postsApi';
import { useSelector } from 'react-redux';
import { SocialPost as SocialPostType } from 'types/posts';
import classNames from 'classnames';

export default function Feed() {
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const { data: posts, refetch, isLoading } = useGetMyFeedQuery(appUser._id);

  return (
    <>
      <ScrollContainer
        refreshControl={
          <CustomRefreshControl refreshing={isLoading} onRefresh={refetch} />
        }
        className={classNames('pb-10', !posts?.length && 'flex-1')}
      >
        {!posts?.length && !isLoading && (
          <NoResults variant="feed" className="my-auto" />
        )}
        {!!posts?.length &&
          posts?.map((postData: SocialPostType) => (
            <SocialPost postData={postData} key={postData._id} />
          ))}
      </ScrollContainer>
      <ButtonIcon
        onPress={() => router.push('settings/newpost')}
        className="absolute bottom-4 right-4"
        icon="image-plus"
        variant="primary"
        size="medium"
      />
    </>
  );
}
