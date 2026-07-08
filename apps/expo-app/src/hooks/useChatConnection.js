import { useState, useContext, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';

import { trpc } from 'modules/common/trpc';
import { usePickImage } from 'modules/storage/application/usePickImage';
import { useUploadFile } from 'modules/storage/application/useUploadFile';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { SocketContext } from '../context/socket';

const useChatConnection = ({ matchId, userId }) => {
  const dispatch = useDispatch();
  const socket = useContext(SocketContext);
  const queryClient = useQueryClient();
  const appUser = useCurrentUser();
  const trpcClient = trpc.useUtils().client;

  const { pickAndUploadImage, isPending: isImagePending } = usePickImage();
  const { uploadFile, isPending: isAudioPending } = useUploadFile();

  const { mutateAsync: saveMessage } = trpc.message.send.useMutation();

  const [typingText, setTypingText] = useState(false);

  const {
    data: { messages = [] },
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetchingNextPage,
    refetch: refetchMessages
  } = useInfiniteQuery({
    queryKey: ['messages'],
    queryFn: ({ pageParam }) =>
      trpcClient.message.list.query({
        conversationId: matchId,
        limit: 20,
        skip: pageParam * 20
      }),
    initialPageParam: 1,
    getNextPageParam: lastPage => lastPage.nextPage ?? undefined,
    initialData: {
      pages: [
        {
          messages: [],
          nextPage: 1
        }
      ]
    }
  });

  const addLocalMessage = useCallback(
    message => {
      queryClient.setQueryData(['messages'], old => [...old, message]);
    },
    [queryClient]
  );

  useEffect(() => {
    initConnectionChat();
    return () => {
      closeConnection();
    };
  }, [initConnectionChat, closeConnection, appUser]);

  const initConnectionChat = useCallback(async () => {
    await refetchMessages();

    socket.emit('init', { roomId: matchId });

    socket.on('newMessage', message => {
      const newMessage = {
        createdAt: message.createdAt,
        text: message.text,
        user: {
          _id: message.senderId
        },
        _id: message.msgId,
        image: message.image,
        location: message.location,
        audio: message.audio
      };
      dispatch(addLocalMessage(newMessage));

      setTypingText(null);
    });
  }, [dispatch, matchId, socket, userId]);

  const closeConnection = useCallback(() => {
    socket.emit('close', { roomId: matchId });
    socket.off('newMessage');
  }, [matchId, socket]);

  const sendMessage = async message => {
    const messageToSave = {
      ...message[0],
      roomId: matchId,
      conversationId: matchId,
      senderId: appUser._id,
      receiverId: userId,
      createdAt: new Date(),
      msgId: message[0]._id,
      messageType: message[0].image ? 'image' : null
    };
    socket.emit('message', messageToSave);
    await saveMessage(messageToSave);

    const messageToChat = {
      ...message[0],
      createdAt: message[0].createdAt.toISOString(),
      messageType: message[0].image ? 'image' : null,
      sent: true
    };
    addLocalMessage(messageToChat);
  };

  const sendImage = async isCamera => {
    const url = await pickAndUploadImage({
      method: isCamera ? 'camera' : 'gallery',
      folder: `chat/${matchId}`
    });

    await sendMessage([
      {
        //this id is temp, only for the sender, on reload, message will take MongoDB id
        _id: Math.random(),
        user: {
          _id: appUser._id
        },
        image: url,
        createdAt: new Date()
      }
    ]);
  };

  const sendAudio = async uri => {
    const url = await uploadFile(uri, `chat/${matchId}/${Date.now()}.m4a`);
    await sendMessage([
      {
        //this id is temp, only for the sender, on reload, message will take MongoDB id
        _id: Math.random(),
        user: {
          _id: appUser._id
        },
        audio: url,
        createdAt: new Date()
      }
    ]);
  };

  const onLoadEarlier = async () => {
    if (hasNextPage) await fetchNextPage();
  };

  return {
    messages,
    hasNextPage,
    isLoading,
    socket,
    sendMessage,
    typingText,
    sendImage,
    sendAudio,
    isUploading: isImagePending || isAudioPending,
    onLoadEarlier,
    isLoadingEarlier: isFetchingNextPage
  };
};

export default useChatConnection;
