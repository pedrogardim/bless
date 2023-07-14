import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Container, Image, StatusTag, Text } from 'uikit';

export default function Match() {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <Container className="items-center justify-between">
      <View />
      <View className="items-center">
        <Image
          source={{
            uri: 'https://images.pexels.com/photos/3765114/pexels-photo-3765114.jpeg?auto=compress&cs=tinysrgb&w=500&lazy=load',
          }}
          className="w-[200] h-[200] ml-24 rounded-full"
        />
        <StatusTag
          variant="affinity"
          label="75"
          className="self-end mt-4 mr-2"
        />
        <Image
          source={{
            uri: 'https://images.pexels.com/photos/16943627/pexels-photo-16943627/free-photo-of-hombre-camisa-sombrero-en-pie.jpeg?auto=compress&cs=tinysrgb&w=500&lazy=load',
          }}
          className="w-[200] h-[200] mr-24 -mt-28 rounded-full"
        />
      </View>
      <View className="items-center">
        <Text size="h1" bold>
          {t('match.connected')}
        </Text>
        <Text className="text-gray-3 text-center">
          {t('match.someonewaiting')}
        </Text>
      </View>
      <View className="w-full">
        <Button
          label={t('match.sendamessage')}
          block
          className="mb-6"
          onPress={() => router.push('/main/chatList')}
        />
        <Button
          label={t('match.moreconnections')}
          variant="secondary"
          block
          onPress={() => router.push('/main/discover')}
        />
      </View>
    </Container>
  );
}
