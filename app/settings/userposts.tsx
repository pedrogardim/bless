import React from 'react';
import { useSelector } from 'react-redux';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Container, ButtonIcon } from 'uikit';
import { NoResults, CustomRefreshControl, SocialPost } from 'components';
import { useGetMyPostsQuery } from 'store/postsApi';
import { SocialPost as SocialPostType } from 'types/posts';

export default function MyPosts() {
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);
  const router = useRouter();

  const { userId, userName } = useLocalSearchParams();

  const {
    data: posts,
    isLoading,
    refetch
  } = useGetMyPostsQuery(userId || appUser._id);

  return (
    <Container edges={['right', 'left', 'bottom']}>
      <Container edges={['right', 'left', 'bottom']} className="p-0">
        <ScrollContainer
          refreshControl={
            <CustomRefreshControl refreshing={isLoading} onRefresh={refetch} />
          }
          className={!posts?.length ? 'flex-1' : ''}
        >
          <Stack.Screen
            options={{
              title: userName
                ? t('social.postsOf', {
                    user: userName.split(' ')[0]
                  })
                : t('social.myPosts')
            }}
          />
          {!posts?.length && !isLoading && (
            <NoResults variant="myPosts" className="my-auto" />
          )}
          {!!posts?.length &&
            posts?.map((postData: SocialPostType) => (
              <SocialPost postData={postData} key={postData._id} />
            ))}
        </ScrollContainer>
        <ButtonIcon
          onPress={() => router.push('settings/newpost')}
          className="absolute bottom-0 right-4"
          icon="image-plus"
          variant="primary"
          size="medium"
        />
      </Container>
    </Container>
  );
}
