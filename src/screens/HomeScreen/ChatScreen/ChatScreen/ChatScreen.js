import React, { useState, useCallback } from 'react';
import { View } from 'react-native';
import { GiftedChat, Bubble, Send, Actions } from 'react-native-gifted-chat';
import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import mockMessages from '../mockData';

import styles from './styles';
import 'dayjs/locale/pt';

const ChatScreen = ({ mainNavigation }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [messages, setMessages] = useState(mockMessages);

  const onSend = useCallback(message => {
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, message),
    );
  }, []);

  const handlePickImage = () => {};

  const renderBubble = props => (
    <Bubble
      {...props}
      wrapperStyle={{
        right: {
          backgroundColor: colors.primary,
        },
      }}
    />
  );

  const renderCameraIcon = () => (
    <Icon name="camera" size={24} color={colors.primary} />
  );

  const renderActions = props => (
    <Actions
      {...props}
      options={{
        ['Send Image']: handlePickImage,
      }}
      icon={renderCameraIcon}
      onSend={args => console.log(args)}
    />
  );

  const renderSend = props => (
    <Send {...props}>
      <View style={styles.sendContainer}>
        <Icon name="send-circle" size={32} color={colors.primary} />
      </View>
    </Send>
  );

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <GiftedChat
        messages={messages}
        onSend={onSend}
        renderBubble={renderBubble}
        renderSend={renderSend}
        renderActions={renderActions}
        locale="pt"
        user={{
          _id: 1,
        }}
        wrapInSafeArea={false}
        bottomOffset={insets.bottom}
        placeholder={t('chat.inputPlaceholder')}
      />
    </View>
  );
};

export default ChatScreen;
