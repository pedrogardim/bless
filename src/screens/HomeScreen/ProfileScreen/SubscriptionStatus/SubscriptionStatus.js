import React from 'react';
import { View, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import moment from 'moment';

import styles from './styles';

const SubscriptionStatus = ({ user }) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Image
        source={require('@assets/images/blessGold.png')}
        style={styles.logo}
      />
      <Text variant="bodyLarge" style={styles.subscriptionInfo}>
        {t('subscription.validthru') +
          ' ' +
          moment(user.planExpirationDate).format('DD/MM/YYYY')}
      </Text>
    </View>
  );
};

export default SubscriptionStatus;
