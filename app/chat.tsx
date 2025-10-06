import React, { useState, useEffect } from "react";
import { Platform } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { GiftedChat } from "react-native-gifted-chat";
import { useTranslation } from "react-i18next";
import { Container } from "uikit";
import useChatConnection from "hooks/useChatConnection";
import {
  CustomComposer,
  CustomInputToolbox,
  CustomSend,
  CustomBubble,
  CustomActions,
  CustomDay,
  ChatHeader,
  CustomLoadEarlier,
} from "components/Chat";
import { LoadingIndicator } from "components/LoadingIndicator";
import { useAppUserSelector } from "hooks/useAppUser";
import { useMessages, useMessagesRealtime } from "hooks/useMessages";

export default function Chat() {
  const { t } = useTranslation();

  const params = useLocalSearchParams();

  const { appUser } = useAppUserSelector();
  const { matchId, userId } = params;

  // Usar el nuevo hook de mensajes
  const {
    messages,
    messageCount,
    isLoading,
    sendMessage: sendMessageHook,
    loadEarlierMessages,
    hasMoreMessages,
    isLoadingMore,
  } = useMessages(matchId as string);

  // Hook para tiempo real
  const { setupRealtimeListener } = useMessagesRealtime(matchId as string);

  // Configurar listener en tiempo real
  useEffect(() => {
    const cleanup = setupRealtimeListener();
    return cleanup;
  }, [matchId, setupRealtimeListener]);

  const {
    sendMessage: sendMessageConnection,
    typingText,
    sendImage,
    isUploading,
  } = useChatConnection({
    matchId,
    userId,
  });

  // Función para enviar mensajes
  const handleSendMessage = async (messages: any[]) => {
    if (messages.length === 0) return;

    // Usar la función del hook de conexión que ya maneja Supabase
    await sendMessageConnection(messages);
  };

  // Función para cargar mensajes anteriores
  const handleLoadEarlier = async () => {
    if (hasMoreMessages && !isLoadingMore) {
      await loadEarlierMessages();
    }
  };

  return (
    <Container avoidKeyboard={Platform.OS === "android"}>
      <ChatHeader
        matchId={matchId as string}
        userId={appUser?.id || ""}
        connectedUserId={userId as string}
      />
      {(isUploading || isLoading) && <LoadingIndicator />}
      <GiftedChat
        messages={messages}
        onSend={handleSendMessage}
        locale="pt"
        user={{ _id: appUser?.id || "" }}
        renderSend={CustomSend}
        renderComposer={(props) => <CustomComposer {...props} />}
        renderInputToolbar={(props) => <CustomInputToolbox {...props} />}
        renderBubble={CustomBubble}
        renderActions={(props) => <CustomActions {...props} sendImage={sendImage} />}
        renderDay={CustomDay}
        renderLoadEarlier={CustomLoadEarlier}
        onLoadEarlier={handleLoadEarlier}
        loadEarlier={hasMoreMessages}
        placeholder={t("chat.inputPlaceholder") as string}
        renderAvatar={null}
      />
    </Container>
  );
}
