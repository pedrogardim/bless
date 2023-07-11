import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Text, UserPhoto } from 'uikit';
import { NoResults } from 'components';
import { matches } from '../../../src/utils/mockData/connections';

export default function Disikes() {
  const { t } = useTranslation();
  return <NoResults variant="dislikes" />;

  // return (
  //   <ScrollContainer>
  //     <Text className="text-gray-3 text-center mb-4">
  //       {t('connections.dislikes')}
  //     </Text>
  //     <View className="flex-row flex-wrap">
  //       {matches.map((user, index) => (
  //         <UserPhoto
  //           key={index}
  //           source={{ uri: user.profile.image }}
  //           label={user.relationDate}
  //           className="mb-6 basis-1/3 px-1"
  //           buttonIcon="undo"
  //         />
  //       ))}
  //     </View>
  //   </ScrollContainer>
  // );
}
