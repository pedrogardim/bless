import { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import {
  ScrollContainer,
  Container,
  Button,
  Input,
  TagCloud,
  Text,
  Icon,
  Image,
  ButtonIcon,
  Spinner
} from 'uikit';

import classNames from 'classnames';

import {
  pickOrTakePictureAsync,
  removeFileFromStorage
} from 'utils/mediaUtils';
import {
  useGetPostQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useLazyGetMyPostsQuery,
  useLazyGetMyFeedQuery
} from 'store/postsApi';

export default function NewPost() {
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const params = useLocalSearchParams();
  const { postId } = params;

  const [caption, setCaption] = useState((params?.caption as string) || '');
  const [category, setCategory] = useState((params?.category as string) || '');
  const [imageUrl, setImageUrl] = useState((params?.imageUrl as string) || '');
  const [isLoading, setIsLoading] = useState(false);

  const isEditing = !!postId;

  const isComplete = caption && category && imageUrl;

  const [addPost] = useAddPostMutation();
  const [updatePost] = useUpdatePostMutation();

  const { data: postData, isLoading: isLoadingPostData } = useGetPostQuery(
    postId as string
  );

  const [refetchMyPosts] = useLazyGetMyPostsQuery();
  const [refetchFeed] = useLazyGetMyFeedQuery();

  useEffect(() => {
    if (postData) {
      setCaption(postData.caption);
      setCategory(postData.category);
      setImageUrl(postData.imageUrl);
    }
  }, [postData]);

  const uploadPicture = () => {
    pickOrTakePictureAsync(
      setImageUrl,
      setIsLoading,
      false,
      `users/${appUser._id}/posts/`
    );
  };

  const removePicture = async () => {
    setIsLoading(true);
    await removeFileFromStorage(imageUrl);
    setImageUrl('');
    setIsLoading(false);
  };

  const publishPost = async () => {
    setIsLoading(true);
    await addPost({
      userId: appUser._id,
      imageUrl,
      caption,
      category,
      location: appUser.location
    });
    await refetchMyPosts(appUser._id);
    await refetchFeed(appUser._id);
    setIsLoading(false);
    router.back();
  };

  const modifyPost = async () => {
    setIsLoading(true);
    await updatePost({
      _id: postId,
      postData: {
        imageUrl,
        caption,
        category
      }
    });
    await refetchMyPosts(appUser._id);
    setIsLoading(false);
    router.back();
  };

  const onInterestSelect = (interest: string) => {
    if (interest === 'addInterest') {
      router.push('/settings/interests');
      return;
    }
    setCategory(interest);
  };

  return (
    <ScrollContainer>
      <Container safeArea="none" avoidKeyboard={true}>
        <Stack.Screen
          options={{
            title: t(isEditing ? 'social.editPost' : 'social.createPost')
          }}
        />
        <Text bold className="text-white text-h5 mb-2">
          {t('social.publishSomething')}
        </Text>
        <TouchableOpacity className="mb-4 min-h-32" onPress={uploadPicture}>
          <View
            className={classNames(
              'aspect-[2] w-full bg-gray-1 rounded-2xl justify-center items-center',
              !imageUrl && 'border-dotted border-gray-3 border-2',
              'overflow-hidden'
            )}
          >
            {imageUrl && (
              <>
                <Image source={{ uri: imageUrl }} className="w-full h-full" />
                <ButtonIcon
                  icon="delete"
                  variant="danger"
                  className="absolute top-2 right-2"
                  onPress={removePicture}
                />
              </>
            )}
            {!imageUrl && (
              <>
                <Icon name="plus" className="text-gray-3 text-h1" />
                <Text className="text-gray-4">
                  {t('social.chooseAPicture')}
                </Text>
              </>
            )}
          </View>
        </TouchableOpacity>
        <Input
          className="mb-4 min-h-32"
          value={caption}
          onChange={setCaption}
          label={t('social.caption')}
          type="textarea"
        />
        <Text className="text-gray-4">{t('social.category')}</Text>
        <TagCloud
          newInterestTag
          options={[
            ...appUser.profile.interests.map((tag: string) => ({
              value: tag,
              label: t(`MyInterests.${tag}`)
            })),
            { value: 'addInterest', label: '+' }
          ]}
          className="mb-4"
          selection={[category]}
          onSelect={onInterestSelect}
        />
        <Button
          disabled={!isComplete}
          label={t(isEditing ? 'ui.save' : 'social.publish')}
          block
          variant="primary"
          onPress={isEditing ? modifyPost : publishPost}
          className="mt-auto"
        />
      </Container>
      {(isLoading || isLoadingPostData) && <Spinner />}
    </ScrollContainer>
  );
}
