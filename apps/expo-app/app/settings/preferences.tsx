import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Toggle, Text, Button, TextLink, Modal } from 'uikit';
import { View } from 'react-native';
import { Stack, useNavigation, useRouter } from 'expo-router';
import { isUserGold } from 'utils/planUtils';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { useUpdateUser } from 'modules/user/useUpdateUser';
import { useLogout } from 'modules/auth/useLogout';
import { useDeleteUser } from 'modules/user/useDeleteUser';

const DEFAULT_PREFERENCES = {
    invisibleMode: false,
    blockSuggestion: false,
    blockInstant: false,
    pushOnMessage: true,
    pushOnLike: true,
    pushOnConnect: true
};

export default function Preferences() {
    const { t } = useTranslation();
    const router = useRouter();
    const navigation = useNavigation();
    const appUser = useCurrentUser();
    const { mutateAsync: updateUser } = useUpdateUser();
    const logoutUser = useLogout();
    const deleteUser = useDeleteUser();

    const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);
    const [isModified, setIsModified] = useState(false);
    const [openDeleteAccountModal, setOpenDeleteAccountModal] = useState(false);

    const onToggle = (key: keyof typeof DEFAULT_PREFERENCES, isGold?: boolean) => {
        setIsModified(true);
        if (isGold && !isUserGold(appUser)) {
            router.push({
                pathname: '/modal/paywall',
                params: {
                    title: t('preferences.setFreeModal.title'),
                    text: t('preferences.setFreeModal.text')
                }
            });
            return;
        }
        setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const onLogout = async () => {
        try {
            await logoutUser();
            router.replace('/login');
        } catch (e) {
            console.log('logout error', e);
            router.replace('/login');
        }
    };

    const onDeleteAccount = async () => {
        setOpenDeleteAccountModal(false);
        await deleteUser();
        router.replace('/onboarding');
    };

    useEffect(() => {
        setPreferences(appUser.preferences || DEFAULT_PREFERENCES);
    }, [appUser]);

    //save new settings on screen back

    useEffect(() => {
        const event = navigation.addListener('beforeRemove', async () => {
            if (isModified && appUser?._id) {
                await updateUser({ id: appUser._id, data: { ...appUser, preferences } });
            }
        });
        return () => {
            event();
        };
    }, [preferences, appUser, navigation]);

    return (
        <>
            <Container safeArea="none" className="justify-between">
                <View className="gap-y-3">
                    <Stack.Screen options={{ title: t('ui.preferences') }} />
                    <View className="px-4 pt-2 pb-4 border border-gray-1 rounded-2xl gap-y-2">
                        {['invisibleMode', /* 'blockSuggestion', */ 'blockInstant'].map(
                            item => (
                                <View key={item}>
                                    <Toggle
                                        onPress={() => onToggle(item, true)}
                                        checked={preferences[item]}
                                        label={t(`preferences.${item}.label`)}
                                    />
                                    {t(`preferences.${item}.helperText`) && (
                                        <Text size="h7" className="text-gray-3">
                                            {t(`preferences.${item}.helperText`)}
                                        </Text>
                                    )}
                                </View>
                            )
                        )}
                    </View>
                    <Text size="h7" className="text-gray-3 self-center mb-4">
                        {t(`preferences.goldOnly`)}
                    </Text>
                    {/*  <Text size="h5" bold className="text-gray-4">
            {t(`preferences.notifications`)}
          </Text>
          {['pushOnMessage', 'pushOnLike', 'pushOnConnect'].map(item => (
            <Toggle
              key={item}
              onPress={() => onToggle(item)}
              checked={preferences[item]}
              label={t(`preferences.${item}.label`)}
            />
          ))} */}
                </View>
                <View className="mt-14 mb-6 items-center">
                    <Button
                        label={t('profile.logout')}
                        block
                        variant="secondary"
                        size="small"
                        onPress={onLogout}
                        className="mb-6"
                    />
                    <TextLink
                        label={t('profile.deleteAccount')}
                        align="center"
                        className="text-danger text-h5"
                        onPress={() => setOpenDeleteAccountModal(true)}
                    />
                </View>
            </Container>
            <Modal
                show={openDeleteAccountModal}
                title={t('profile.deleteAccountModal.title')}
                text={t('profile.deleteAccountModal.text')}
                onClose={() => setOpenDeleteAccountModal(false)}
                ctaPrimary={{
                    label: t('ui.confirm'),
                    onPress: onDeleteAccount
                }}
                ctaSecondary={{
                    label: t('ui.cancel'),
                    onPress: () => setOpenDeleteAccountModal(false)
                }}
                variant="danger"
            />
        </>
    );
}
