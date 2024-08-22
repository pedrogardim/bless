import { useState, useContext, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { SocketContext } from '../context/socket';

import {
  loadMessages,
  addLocalMessage,
  saveMessage,
  loadMoreMessages
} from 'store/messagesSlice';
import { clearChat } from 'store/messagesSlice';

import { sendPushNotification } from 'utils/notificationsUtils';
import { usePickImage } from 'modules/storage/application/usePickImage';
import { useUploadFile } from 'modules/storage/application/useUploadFile';

const useChatConnection = ({ matchId, userId }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const socket = useContext(SocketContext);
  const { pickAndUploadImage, isPending: isImagePending } = usePickImage();
  const { uploadFile, isPending: isAudioPending } = useUploadFile();

  const [typingText, setTypingText] = useState(false);

  const [isLoadingEarlier, setIsLoadingEarlier] = useState(false);

  const { appUser } = useSelector(state => state.appUser);
  const { messages } = useSelector(state => state.messages);

  useEffect(() => {
    initConnectionChat();
    return () => {
      closeConnection();
    };
  }, [initConnectionChat, closeConnection, appUser]);

  const initConnectionChat = useCallback(() => {
    dispatch(clearChat());
    dispatch(loadMessages(matchId));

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

    // socket.on('newCall', () => {
    //   console.log(userData.name.padStart(20, ' '), '>>> newCall');
    //   navigation.navigate('VideoChat', {
    //     initialCallState: 'INCOMING_CALL',
    //     matchId,
    //     userData
    //   });
    // });
  }, [dispatch, matchId, socket, navigation, userId]);

  const closeConnection = useCallback(() => {
    socket.emit('close', { roomId: matchId });
    socket.off('newMessage');
  }, [matchId, socket]);

  const sendMessage = message => {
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
    dispatch(saveMessage(messageToSave));

    const messageToChat = {
      ...message[0],
      createdAt: message[0].createdAt.toISOString(),
      messageType: message[0].image ? 'image' : null,
      sent: true
    };
    dispatch(addLocalMessage(messageToChat));

    sendPushNotification({
      receiverId: userId,
      title: appUser.profile.firstName,
      text: message[0].image
        ? 'Foto 📸'
        : message[0].audio
        ? 'Audio 🔊'
        : message[0].text,
      data: {
        type: 'message',
        conversationId: matchId,
        userData: appUser
      }
    });
  };

  const sendImage = async isCamera => {
    const url = await pickAndUploadImage({
      method: isCamera ? 'camera' : 'gallery',
      folder: `chat/${matchId}`
    });

    sendMessage([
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
    sendMessage([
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
    setIsLoadingEarlier(true);
    await dispatch(loadMoreMessages(matchId, messages.length));
    setIsLoadingEarlier(false);
  };

  return {
    socket,
    sendMessage,
    typingText,
    sendImage,
    sendAudio,
    isUploading: isImagePending || isAudioPending,
    onLoadEarlier,
    isLoadingEarlier
  };
};

export default useChatConnection;
