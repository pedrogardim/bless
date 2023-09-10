import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { GiftedChat } from 'react-native-gifted-chat';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Container } from 'uikit';
import useChatConnection from 'hooks/useChatConnection';
import {
  CustomComposer,
  CustomInputToolbox,
  CustomSend,
  CustomBubble,
  CustomActions,
  CustomDay,
  ChatHeader,
  CustomLoadEarlier,
  CustomAudioMessage
} from 'components/Chat';
import { LoadingIndicator } from 'components/LoadingIndicator';
import { useSelector } from 'react-redux';

export default function Chat() {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const params = useLocalSearchParams();

  const [isRecording, setIsRecording] = useState(false);
  const [inputToolbarHeight, setInputToolbarHeight] = useState(0);

  const { messages, messageCount, isLoading } = useSelector(
    state => state.messages
  );
  const { appUser } = useSelector(state => state.appUser);

  const { matchId, userId } = params;

  const {
    sendMessage,
    typingText,
    sendImage,
    sendAudio,
    isUploading,
    onLoadEarlier,
    isLoadingEarlier
  } = useChatConnection({
    matchId,
    userId
  });

  return (
    <Container>
      <ChatHeader userId={userId as string} targetId={appUser._id} />
      {(isUploading || isLoading) && <LoadingIndicator />}
      <GiftedChat
        messages={messages}
        onSend={sendMessage}
        locale="pt"
        user={{ _id: appUser._id }}
        wrapInSafeArea={false}
        renderSend={CustomSend}
        renderComposer={props => (
          <CustomComposer
            {...props}
            onRecorded={sendAudio}
            isRecording={isRecording}
            setIsRecording={setIsRecording}
            setInputToolbarHeight={setInputToolbarHeight}
          />
        )}
        renderInputToolbar={props => <CustomInputToolbox {...props} />}
        renderBubble={CustomBubble}
        renderActions={props => (
          <CustomActions {...props} sendImage={sendImage} />
        )}
        renderDay={CustomDay}
        renderLoadEarlier={CustomLoadEarlier}
        renderMessageAudio={props => <CustomAudioMessage {...props} />}
        onLoadEarlier={onLoadEarlier}
        loadEarlier={messages?.length < messageCount}
        bottomOffset={insets.bottom + 8}
        placeholder={t('chat.inputPlaceholder') as string}
        renderAvatar={null}
        renderFooter={() => (
          //to push content up as input grows
          <View
            style={{
              height: inputToolbarHeight - 32
            }}
          />
        )}
      />
    </Container>
  );
}
