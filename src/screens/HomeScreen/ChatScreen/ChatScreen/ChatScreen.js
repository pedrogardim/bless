import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme, Text, Avatar } from 'react-native-paper';
import {
  GiftedChat,
  LoadEarlier,
  Bubble,
  Send,
  Actions,
} from 'react-native-gifted-chat';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import useChatConnection from './useChatConnection';
import { loadMoreMessages, clearChat } from '@store/messagesSlice';
import { pickOrTakePictureAsync } from '../../../../utils/mediaUtils';

import styles from './styles';
import 'dayjs/locale/pt';
import { Spinner } from '@ui/components';

const ChatScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { messages, messageCount, isLoading } = useSelector(
    state => state.messages,
  );
  const { appUser } = useSelector(state => state.appUser);
  const { matches } = useSelector(state => state.matches);
  const { matchId } = route.params;
  const { userData } =
    useMemo(
      () => matches?.find(match => match._id === matchId),
      [matchId, matches],
    ) || {};

  const { sendMessage, typingText } = useChatConnection({
    _id: matchId,
    userData,
  });
  const [isLoadingEarlier, setIsLoadingEarlier] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearChat());
      };
    }, [dispatch]),
  );

  useEffect(() => {
    const renderChatHeader = () => (
      <View style={styles.headerTitle}>
        <Avatar.Image size={32} source={{ uri: userData?.profileImage }} />
        <Text style={styles.headerText}>{userData?.name}</Text>
      </View>
    );
    navigation.setOptions({
      headerTitle: renderChatHeader,
      headerBackTitle: null,
    });
  }, [navigation, userData]);

  const handlePickImage = isCamera => {
    const sendMessageWithImage = url => {
      sendMessage([
        {
          //this id is temp, only for the sender, on reload, message will take MongoDB id
          _id: Math.random(),
          user: {
            _id: appUser._id,
          },
          image: url,
          createdAt: new Date(),
        },
      ]);
    };
    pickOrTakePictureAsync(
      sendMessageWithImage,
      setIsUploading,
      isCamera,
      `chat/${matchId}/`,
    );
  };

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
        [t('profile.photoSelector.launchCamera')]: () => handlePickImage(true),
        [t('profile.photoSelector.fromGallery')]: () => handlePickImage(false),
        [t('ui.cancel')]: () => {},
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
    await dispatch(loadMoreMessages(matchId, messages.length));
    setIsLoadingEarlier(false);
  };

  const myLoadEarlier = props => (
    <LoadEarlier {...props} label={t('chat.loadMoreMessages')} />
  );

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      {(isUploading || isLoading) && <Spinner />}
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
