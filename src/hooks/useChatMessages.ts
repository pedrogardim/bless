import { useState, useEffect, useCallback } from "react";
import { useChat } from "./useChat";

export interface ChatMessage {
  _id: string;
  text: string;
  createdAt: string;
  user: {
    _id: string;
    name: string;
    avatar?: string;
  };
  image?: string;
  audio?: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  sent?: boolean;
  received?: boolean;
}

export const useChatMessages = (conversationId?: string) => {
  const {
    messages,
    conversations,
    isLoading,
    isLoadingMessages,
    error,
    fetchConversations,
    fetchMessages,
    sendMessage,
    markMessageAsReceived,
    setupRealtimeListener,
  } = useChat(conversationId);

  const [isTyping, setIsTyping] = useState(false);

  // Transformar mensajes al formato esperado por GiftedChat
  const transformedMessages: ChatMessage[] = messages.map((msg) => ({
    _id: msg._id,
    text: msg.text,
    createdAt: new Date(msg.createdAt),
    user: {
      _id: msg.user._id,
      name: msg.user.name,
      avatar: msg.user.avatar,
    },
    image: msg.image,
    audio: msg.audio,
    location: msg.location,
    sent: msg.sent,
    received: msg.received,
  }));

  const onSend = useCallback(
    async (messages: ChatMessage[]) => {
      if (!conversationId || messages.length === 0) return;

      const message = messages[0];
      try {
        await sendMessage(
          conversationId,
          message.text,
          message.image,
          message.audio,
          message.location
        );
      } catch (error) {
        console.error("Error sending message:", error);
      }
    },
    [conversationId, sendMessage]
  );

  const loadEarlierMessages = useCallback(async () => {
    if (!conversationId) return [];

    try {
      const newMessages = await fetchMessages(conversationId, 20, messages.length);
      return newMessages.map((msg) => ({
        _id: msg._id,
        text: msg.text,
        createdAt: new Date(msg.createdAt),
        user: {
          _id: msg.user._id,
          name: msg.user.name,
          avatar: msg.user.avatar,
        },
        image: msg.image,
        audio: msg.audio,
        location: msg.location,
        sent: msg.sent,
        received: msg.received,
      }));
    } catch (error) {
      console.error("Error loading earlier messages:", error);
      return [];
    }
  }, [conversationId, messages.length, fetchMessages]);

  const markAsRead = useCallback(
    async (messageId: string) => {
      try {
        await markMessageAsReceived(messageId);
      } catch (error) {
        console.error("Error marking message as read:", error);
      }
    },
    [markMessageAsReceived]
  );

  // Configurar listener en tiempo real cuando hay conversationId
  useEffect(() => {
    if (conversationId) {
      const cleanup = setupRealtimeListener(conversationId);
      return cleanup;
    }
  }, [conversationId, setupRealtimeListener]);

  return {
    messages: transformedMessages,
    conversations,
    isLoading,
    isLoadingMessages,
    error,
    isTyping,
    onSend,
    loadEarlierMessages,
    markAsRead,
    fetchConversations,
  };
};
