import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Container, Text } from 'uikit';
import terms from './terms.json';

const Terms = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const { t } = useTranslation();

  const screen = 'terms';
  const handleSubmit = async () => {
    router.push('/profiling/name');
  };

  const isCloseToBottom = ({
    layoutMeasurement,
    contentOffset,
    contentSize
  }) => {
    const paddingToBottom = 20;
    return (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    );
  };

  return (
    <Container className="flex justify-between">
      <View className="flex-1">
        <Text size="h2" bold className="mt-8 mb-4">
          {t(`profiling.${screen}.title`)}
        </Text>

        <View className="rounded-3xl bg-gray-1 py-4 flex-1 mb-6">
          <ScrollView
            // style={{ height: height - insets.bottom - insets.top - 221 }}
            className="rounded-3xl bg-gray-1 px-4"
            scrollEventThrottle={16}
            onScroll={({ nativeEvent }) => {
              if (isCloseToBottom(nativeEvent)) {
                setIsScrolled(true);
              }
            }}
          >
            <Text size="h7">{terms.text}</Text>
          </ScrollView>
        </View>
      </View>

      <Button
        disabled={!isScrolled}
        onPress={handleSubmit}
        block
        label={t('profiling.accept')}
      />
    </Container>
  );
};

export default Terms;
