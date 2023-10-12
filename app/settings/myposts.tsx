import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { Stack, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Container, ButtonIcon } from 'uikit';
import {
  NoResults,
  CustomRefreshControl,
  SocialPost,
  LoadingIndicator
} from 'components';
import { useGetMyPostsQuery } from 'store/postsApi';
import { SocialPost as SocialPostType } from 'types/posts';

export default function MyPosts() {
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);
  const router = useRouter();

  const { data: posts, isLoading, refetch } = useGetMyPostsQuery(appUser._id);

  return (
    <Container edges={['right', 'left', 'bottom']}>
      <Container edges={['right', 'left', 'bottom']} className="p-0">
        <ScrollContainer
          refreshControl={
            <CustomRefreshControl refreshing={isLoading} onRefresh={refetch} />
          }
        >
          <Stack.Screen options={{ title: t('social.myPosts') }} />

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
          className="absolute bottom-4 right-4"
          icon="image-plus"
          variant="primary"
          size="medium"
        />
      </Container>
    </Container>
  );
}
