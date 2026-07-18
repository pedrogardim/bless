import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Text } from 'uikit';
import { useDispatch } from 'react-redux';
import { Stack, useNavigation } from 'expo-router';
import { PhotoSelector } from 'components';
import { useUpdateUser } from 'modules/user/useUpdateUser';
import useRewards from 'hooks/useRewards';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function MyPhotos() {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const appUser = useCurrentUser();
    const { mutateAsync: updateUser } = useUpdateUser();
    const { checkRewards } = useRewards();
    const navigation = useNavigation();

    const [photoSelectorError, setPhotoSelectorError] = useState<boolean>(false);

    const onPhotosChanged = async (images: string[]) => {
        checkRewards({
            ...appUser,
            profile: { ...appUser.profile, images }
        });

        setPhotoSelectorError(images.length === 0);

        //save on photo change to avoid discart changes and having unused photos on GCS
        const { energyLevel: _energyLevel, rewards: _rewards, ...safeUser } = appUser;
        await updateUser({
            id: appUser._id,
            data: {
                ...safeUser,
                profile: { ...appUser.profile, images }
            }
        });
    };

    useEffect(() => {
        const event = navigation.addListener('beforeRemove', e => {
            if (!photoSelectorError) {
                return;
            }
            e.preventDefault();
        });
        return () => {
            event();
        };
    }, [photoSelectorError, navigation]);

    return (
        <Container safeArea="none">
            <Stack.Screen options={{ title: t('profile.images.title') }} />
            <PhotoSelector
                images={appUser?.profile?.images}
                onChange={onPhotosChanged}
                error={
                    photoSelectorError ? t('profile.photoSelector.error') : undefined
                }
            />
            <Text className="text-gray-3 text-center mt-3">
                {t('profile.images.tip')}
            </Text>
        </Container>
    );
}
