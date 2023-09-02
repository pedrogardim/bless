import { useTranslation } from 'react-i18next';
import { Container, Text } from 'uikit';
import { useSelector, useDispatch } from 'react-redux';
import { Stack } from 'expo-router';
import { PhotoSelector } from 'components';
import { updateUser } from 'store/appUserSlice';
import useRewards from 'hooks/useRewards';

export default function MyPhotos() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { checkRewards } = useRewards();

  const onPhotosChanged = async (images: string[]) => {
    const updatedRewardsAndEnergy = checkRewards({
      ...appUser,
      profile: { ...appUser.profile, images }
    });

    //save on photo change to avoid discart changes and having unused photos on GCS
    await dispatch(
      updateUser(appUser._id, {
        ...appUser,
        ...updatedRewardsAndEnergy,
        profile: { ...appUser.profile, images }
      })
    );
  };
  return (
    <Container safeArea="none">
      <Stack.Screen options={{ title: t('profile.images.title') }} />
      <PhotoSelector
        images={appUser?.profile?.images}
        onChange={onPhotosChanged}
      />
      <Text className="text-gray-3 text-center mt-3">
        {t('profile.images.tip')}
      </Text>
    </Container>
  );
}
