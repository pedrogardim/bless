import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Toggle, Text, Button, TextLink, Modal } from 'uikit';
import { View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser, deleteUser } from '@store/appUserSlice';

const DEFAULT_SETTINGS = {
  invisibleMode: false,
  blockSuggestion: false,
  blockInstant: false,
  pushOnMessage: false,
  pushOnLike: false,
  pushOnConnect: false,
};

export default function Preferences() {
  const { t } = useTranslation();
  const router = useRouter();
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [openModal, setOpenModal] = useState(false);
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const onToggle = (key: string, isGold?: boolean) => {
    if (isGold) {
      router.push('/modal/paywall');
      return;
    }
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const onLogout = async () => {
    await dispatch(logoutUser(appUser));
    router.replace('/login');
  };

  const onDeleteAccount = async () => {
    await dispatch(deleteUser(appUser));
    router.replace('/login');
  };

  return (
    <>
      <Container safeArea="none" className="justify-between">
        <View className="gap-y-3">
          <Stack.Screen options={{ title: t('ui.preferences') }} />
          <View className="px-4 pt-2 pb-4 border border-gray-3 rounded-2xl gap-y-2">
            {['invisibleMode', 'blockSuggestion', 'blockInstant'].map(item => (
              <View key={item}>
                <Toggle
                  onPress={() => onToggle(item, true)}
                  checked={settings[item]}
                  label={t(`preferences.${item}.label`)}
                />
                {t(`preferences.${item}.helperText`) && (
                  <Text size="h7" className="text-gray-3">
                    {t(`preferences.${item}.helperText`)}
                  </Text>
                )}
              </View>
            ))}
          </View>
          <Text size="h7" className="text-gray-3 self-center mb-4">
            {t(`preferences.goldOnly`)}
          </Text>
          <Text size="h5" bold className="text-gray-4">
            {t(`preferences.notifications`)}
          </Text>
          {['pushOnMessage', 'pushOnLike', 'pushOnConnect'].map(item => (
            <Toggle
              key={item}
              onPress={() => onToggle(item, true)}
              checked={settings[item]}
              label={t(`preferences.${item}.label`)}
            />
          ))}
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
            onPress={() => setOpenModal(true)}
          />
        </View>
      </Container>
      <Modal
        show={openModal}
        title={t('profile.deleteAccountModal.title')}
        text={t('profile.deleteAccountModal.text')}
        onClose={() => setOpenModal(false)}
        ctaPrimary={{
          label: t('ui.confirm'),
          onPress: onDeleteAccount,
        }}
        ctaSecondary={{
          label: t('ui.cancel'),
          onPress: () => setOpenModal(false),
        }}
        variant="danger"
      />
    </>
  );
}
