import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { View } from 'react-native';
import {
  GiftedChat,
  LoadEarlier,
  Bubble,
  Send,
  Actions,
} from 'react-native-gifted-chat';
import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { loadMoreMessages } from '@store/messagesSlice';

import styles from './styles';
import 'dayjs/locale/pt';
import useChatConnection from './useChatConnection';

const ChatScreen = ({ route, mainNavigation }) => {
  const { _id, userData } = route.params;
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { messages, messageCount } = useSelector(state => state.messages);
  const { appUser } = useSelector(state => state.appUser);
  const dispatch = useDispatch();
  const { sendMessage, typingText } = useChatConnection({ _id, userData });
  const [isLoadingEarlier, setIsLoadingEarlier] = useState(false);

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

  const onLoadEarlier = async () => {
    setIsLoadingEarlier(true);
    await dispatch(loadMoreMessages(_id, messages.length));
    setIsLoadingEarlier(false);
  };

  const myLoadEarlier = props => (
    <LoadEarlier {...props} label={t('chat.loadMoreMessages')} />
  );

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <GiftedChat
        messages={messages}
        onSend={sendMessage}
        renderBubble={renderBubble}
        renderSend={renderSend}
        renderActions={renderActions}
        locale="pt"
        user={{
          _id: appUser._id,
        }}
        isTyping={typingText}
        wrapInSafeArea={false}
        bottomOffset={insets.bottom}
        placeholder={t('chat.inputPlaceholder')}
        renderAvatar={null}
        loadEarlier={messages?.length < messageCount}
        onLoadEarlier={() => onLoadEarlier()}
        isLoadingEarlier={isLoadingEarlier}
        renderLoadEarlier={myLoadEarlier}
      />
    </View>
  );
};

export default ChatScreen;
