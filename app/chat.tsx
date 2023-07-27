import React from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { GiftedChat } from 'react-native-gifted-chat';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Container } from 'uikit';
import {
  CustomComposer,
  CustomInputToolbox,
  CustomSend,
  CustomBubble,
  CustomActions,
  CustomDay,
  ChatHeader
} from 'components/Chat';
import { messages } from 'utils/mockData/messages';

export default function Chat() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const params = useLocalSearchParams();
  const { userId } = params;

  //remove on real implementation
  console.log(userId);

  return (
    <Container>
      <ChatHeader />
      {/* {(isUploading || isLoading) && <Spinner />} */}
      <GiftedChat
        messages={messages}
        onSend={a => console.log('send', a)}
        locale="pt"
        user={{ _id: '1' }}
        wrapInSafeArea={false}
        renderSend={CustomSend}
        renderComposer={CustomComposer}
        renderInputToolbar={CustomInputToolbox}
        renderBubble={CustomBubble}
        renderActions={CustomActions}
        renderDay={CustomDay}
        bottomOffset={insets.bottom}
        placeholder={t('chat.inputPlaceholder') as string}
        renderAvatar={null}
        // loadEarlier={messages?.length < messageCount}
        // onLoadEarlier={() => onLoadEarlier()}
        // isLoadingEarlier={isLoadingEarlier}
        // renderLoadEarlier={myLoadEarlier}
        // renderMessageAudio={renderMessageAudio}
      />
    </Container>
  );
}
