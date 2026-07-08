import React, { useState } from 'react';
import { Platform } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { GiftedChat } from 'react-native-gifted-chat';
import { useTranslation } from 'react-i18next';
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
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function Chat() {
    const { t } = useTranslation();

    const params = useLocalSearchParams();

    const [isRecording, setIsRecording] = useState(false);
    const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);

    const appUser = useCurrentUser();

    const { matchId, userId } = params;

    const {
        messages,
        isLoading,
        hasNextPage,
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
        <Container
            avoidKeyboard={Platform.OS === 'android'}
        >
            <ChatHeader
                matchId={matchId as string}
                userId={appUser._id}
                connectedUserId={userId as string}
            />
            {(isUploading || isLoading) && <LoadingIndicator />}
            <GiftedChat
                messages={messages}
                onSend={sendMessage}
                locale="pt"
                user={{ _id: appUser._id }}
                renderSend={CustomSend}
                renderComposer={props => (
                    <CustomComposer
                        {...props}
                        onRecorded={sendAudio}
                        isRecording={isRecording}
                        setIsRecording={setIsRecording}
                    />
                )}
                renderInputToolbar={props => <CustomInputToolbox {...props} />}
                renderBubble={CustomBubble}
                renderActions={props => (
                    <CustomActions {...props} sendImage={sendImage} />
                )}
                renderDay={CustomDay}
                renderLoadEarlier={CustomLoadEarlier}
                renderMessageAudio={props =>
                    <CustomAudioMessage {...props}
                        currentlyPlaying={currentlyPlaying}
                        setCurrentlyPlaying={setCurrentlyPlaying}
                    />
                }
                onLoadEarlier={onLoadEarlier}
                loadEarlier={hasNextPage}
                placeholder={t('chat.inputPlaceholder') as string}
                renderAvatar={null}
            />
        </Container>
    );
}
