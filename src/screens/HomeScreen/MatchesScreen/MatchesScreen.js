import React from 'react';

import { View } from 'react-native';
import { Text, IconButton, Button } from 'react-native-paper';
import { useTheme } from 'react-native-paper';

import styles from './styles';

import { counterActions } from '../../../store/counter-slice';
import { useSelector, useDispatch } from 'react-redux';

import { useTranslation } from 'react-i18next';

const MatchesScreen = ({ mainNavigation }) => {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.counter.value);
  const { add, subtract } = counterActions;
  const { t } = useTranslation();
  const theme = useTheme();
  const openChat = () => mainNavigation.navigate('Chat');

  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: theme.colors.background,
      }}
    >
      <Text variant="titleLarge">{value}</Text>
      <Text variant="titleLarge">{t('welcome.message')}</Text>
      <IconButton
        icon="plus"
        mode="contained"
        onPress={() => {
          dispatch(add());
        }}
      />

      <IconButton
        icon="minus"
        mode="contained"
        onPress={() => {
          dispatch(subtract());
        }}
      />
      <Button
        onPress={openChat}
        mode="contained"
      >
        Open Chat
      </Button>
    </View>
  );
};

export default MatchesScreen;
