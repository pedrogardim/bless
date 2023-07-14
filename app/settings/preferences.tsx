import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Toggle, Text } from 'uikit';
import { View } from 'react-native';
import { Stack, useRouter } from 'expo-router';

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

  const onToggle = (key: string, isGold?: boolean) => {
    if (isGold) {
      router.push('/modal/paywall');
      return;
    }
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Container safeArea="none" className="gap-y-3">
      <Stack.Screen options={{ title: t('ui.preferences') }} />
      <View className="px-4 pt-2 pb-4 border border-gray-3 rounded-2xl gap-y-2">
        {['invisibleMode', 'blockSuggestion', 'blockInstant'].map(item => (
          <View key={item} className="bg">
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
    </Container>
  );
}
