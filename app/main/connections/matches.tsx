import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Text, UserPhoto } from 'uikit';
// import { NoResults } from 'components';
import { matches } from '../../../src/utils/mockData/connections';

export default function Matches() {
  const { t } = useTranslation();
  // return <NoResults variant="matches" />;

  return (
    <ScrollContainer>
      <Text className="text-gray-3 text-center mb-4">
        {t('connections.match')}
      </Text>
      <View className="flex-row flex-wrap">
        {matches.map((user, index) => (
          <UserPhoto
            instantConnect={user.connectionType === 'superlike'}
            isOnline={user.isOnline}
            key={index}
            source={{ uri: user.profile.image }}
            label={user.name}
            className="mb-6 basis-1/2 px-1"
          />
        ))}
      </View>
    </ScrollContainer>
  );
}
