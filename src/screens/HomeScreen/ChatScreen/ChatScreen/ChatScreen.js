import React, { useState, useEffect, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme, Text, Avatar, IconButton } from 'react-native-paper';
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

import useChatConnection from '@hooks/useChatConnection';
import { loadMoreMessages } from '@store/messagesSlice';
import { loadMatches } from '@store/matchesSlice';

import styles from './styles';
import 'dayjs/locale/pt';
import { Spinner, UserDetailsModal } from '@components';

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

  const { sendMessage, typingText, sendImage, isUploading, completeUserData } =
    useChatConnection({
      matchId,
      userData,
    });
  const [isLoadingEarlier, setIsLoadingEarlier] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  useEffect(() => {
    const renderChatHeader = () => (
      <TouchableOpacity
        style={styles.headerTitle}
        onPress={() => setIsUserModalOpen(true)}
      >
        <Avatar.Image size={32} source={{ uri: userData?.profileImage }} />
        <Text style={styles.headerText}>{userData?.name}</Text>
      </TouchableOpacity>
    );
    navigation.setOptions({
      headerTitle: renderChatHeader,
      headerBackTitle: null,
      // headerRight: () => (
      //   <IconButton
      //     style={styles.iconButton}
      //     icon="video"
      //     iconColor={colors.primary}
      //     size={26}
      //     onPress={() => {
      //       navigation.navigate('VideoChat', {
      //         initialCallState: 'OUTGOING_CALL',
      //         matchId,
      //         userData,
      //       });
      //     }}
      //   />
      // ),
    });
  }, [navigation, userData, colors]);

  const renderBubble = props => (
    <Bubble
      {...props}
      wrapperStyle={{
        right: {
          backgroundColor: colors.primaryContainer,
        },
      }}
      textStyle={{
        right: {
          color: colors.onBackground,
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
        [t('profile.photoSelector.launchCamera')]: () => sendImage(true),
        [t('profile.photoSelector.fromGallery')]: () => sendImage(false),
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

  const onUserReported = () => {
    navigation.navigate('Home');
    dispatch(loadMatches(appUser._id));
  };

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
        user={{ _id: appUser._id }}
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
      {completeUserData && (
        <UserDetailsModal
          isVisible={isUserModalOpen}
          user={completeUserData}
          onClose={() => setIsUserModalOpen(false)}
          onReported={onUserReported}
          matchId={matchId}
        />
      )}
    </View>
  );
};

export default ChatScreen;
