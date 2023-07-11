import React, { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Modal, ScrollContainer, Text, UserPhoto } from 'uikit';
// import { NoResults } from 'components';
import { matches } from '../../../src/utils/mockData/connections';

export default function LikesReceived() {
  const { t } = useTranslation();
  const [openModal, setOpenModal] = useState(false);
  // return <NoResults variant="likesReceived" />;

  const userPlan = 'free';

  const onPressHandler = () => {
    if (userPlan === 'free') {
      setOpenModal(true);
    }
  };

  return (
    <>
      <ScrollContainer>
        <Text className="text-gray-3 text-center mb-4">
          {t('connections.likesReceived')}
        </Text>
        <View className="flex-row flex-wrap">
          {matches.map((user, index) => (
            <UserPhoto
              blur={userPlan === 'free'}
              instantConnect={user.connectionType === 'superlike'}
              isOnline={user.isOnline}
              key={index}
              source={{ uri: user.profile.image }}
              label={userPlan !== 'free' && user.name}
              className="mb-6 basis-1/2 px-1"
              onPress={onPressHandler}
            />
          ))}
        </View>
      </ScrollContainer>
      <Modal
        show={openModal}
        title={t('connections.likesReceivedFreeModal.title')}
        text={t('connections.likesReceivedFreeModal.text')}
        ctaSecondary={{
          label: t('connections.likesReceivedFreeModal.cancel'),
          onPress: () => setOpenModal(false),
        }}
        ctaPrimary={{
          label: t('connections.likesReceivedFreeModal.ok'),
          onPress: () => setOpenModal(false),
        }}
      />
    </>
  );
}
