import { useState, useCallback } from "react";

import { usePickImage } from "modules/storage/application/usePickImage";
import { useAppUserSelector } from "./useAppUser";
import { useMessages } from "./useMessages";

const useChatConnection = ({ matchId, userId }) => {
  const { pickAndUploadImage, isPending: isImagePending } = usePickImage();

  const [typingText, setTypingText] = useState(false);

  const { appUser } = useAppUserSelector();

  // Usar el nuevo hook de mensajes (ya incluye realtime de Supabase)
  const {
    messages,
    sendMessage: sendMessageHook,
    loadEarlierMessages,
    clearMessages,
  } = useMessages(matchId);

  const sendMessage = async (message) => {
    const messageData = message[0];

    // Enviar usando el hook de Supabase (incluye realtime automático)
    try {
      await sendMessageHook(
        messageData.text,
        messageData.image,
        undefined, // audio removido
        messageData.location
      );
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const sendImage = async (isCamera) => {
    const url = await pickAndUploadImage({
      method: isCamera ? "camera" : "gallery",
      folder: `chat/${matchId}`,
    });

    sendMessage([
      {
        //this id is temp, only for the sender, on reload, message will take MongoDB id
        _id: Math.random(),
        user: {
          _id: appUser.id,
        },
        image: url,
        createdAt: new Date(),
      },
    ]);
  };

  const onLoadEarlier = async () => {
    await loadEarlierMessages();
  };

  return {
    sendMessage,
    typingText,
    sendImage,
    isUploading: isImagePending,
    onLoadEarlier,
    isLoadingEarlier: false, // Ahora se maneja en el hook de mensajes
  };
};

export default useChatConnection;
