import { useState, useContext, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { SocketContext } from '../context/socket';

import {
  loadMessages,
  addLocalMessage,
  saveMessage,
} from '@store/messagesSlice';
import { updateLastMessage } from '@store/matchesSlice';
import { clearChat } from '@store/messagesSlice';

import { sendPushNotification } from '@utils/notificationsUtils';
import { pickOrTakePictureAsync, uploadAudio } from '@utils/mediaUtils';
import { authRequest } from '@utils/http';

const useChatConnection = ({ matchId, userData }) => {
  const dispatch = useDispatch();
  const [typingText, setTypingText] = useState(false);
  const [completeUserData, setCompleteUserData] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const { appUser } = useSelector(state => state.appUser);
  const navigation = useNavigation();
  const socket = useContext(SocketContext);

  useEffect(() => {
    initConnectionChat();
    return () => {
      closeConnection();
    };
  }, [initConnectionChat, closeConnection, appUser]);

  useEffect(() => {
    if (userData?._id) {
      const getCompleteUser = async () => {
        const response = await authRequest(`users/${userData._id}`);
        setCompleteUserData(response.data);
      };
      getCompleteUser();
    }
  }, [userData?._id]);

  const initConnectionChat = useCallback(() => {
    dispatch(clearChat());
    dispatch(loadMessages(matchId));

    socket.emit('init', { roomId: matchId });

    socket.on('newMessage', message => {
      const newMessage = {
        createdAt: message.createdAt,
        text: message.text,
        user: {
          _id: message.senderId,
        },
        _id: message.msgId,
        image: message.image,
        location: message.location,
        audio: message.audio,
      };
      dispatch(addLocalMessage(newMessage));
      dispatch(
        updateLastMessage({
          matchId,
          message: {
            text: message.text,
            userId: message.senderId,
            createdAt: message.createdAt,
          },
        }),
      );
      setTypingText(null);
    });

    socket.on('newCall', () => {
      console.log(userData.name.padStart(20, ' '), '>>> newCall');
      navigation.navigate('VideoChat', {
        initialCallState: 'INCOMING_CALL',
        matchId,
        userData,
      });
    });
  }, [dispatch, matchId, socket, navigation, userData]);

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
      receiverId: userData._id,
      createdAt: new Date(),
      msgId: message[0]._id,
      messageType: message[0].image ? 'image' : null,
    };
    socket.emit('message', messageToSave);
    dispatch(saveMessage(messageToSave));

    const messageToChat = {
      ...message[0],
      createdAt: message[0].createdAt.toISOString(),
      messageType: message[0].image ? 'image' : null,
      sent: true,
    };
    dispatch(addLocalMessage(messageToChat));

    dispatch(
      updateLastMessage({
        matchId,
        message: {
          text: message[0].image
            ? 'Foto 📸'
            : message[0].audio
            ? 'Audio 🔊'
            : message[0].text,
          userId: appUser._id,
          createdAt: new Date(),
        },
      }),
    );
    sendPushNotification({
      receiverId: userData._id,
      title: appUser.name,
      text: message[0].image
        ? 'Foto 📸'
        : message[0].audio
        ? 'Audio 🔊'
        : message[0].text,
      data: {
        type: 'message',
        conversationId: matchId,
        userData: appUser,
      },
    });
  };

  const sendImage = isCamera => {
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

  const sendAudio = uri => {
    const sendMessageWithAudio = url => {
      sendMessage([
        {
          //this id is temp, only for the sender, on reload, message will take MongoDB id
          _id: Math.random(),
          user: {
            _id: appUser._id,
          },
          audio: url,
          createdAt: new Date(),
        },
      ]);
    };
    uploadAudio(uri, sendMessageWithAudio, setIsUploading, `chat/${matchId}/`);
  };

  return {
    socket,
    sendMessage,
    typingText,
    sendImage,
    sendAudio,
    isUploading,
    completeUserData,
  };
};

export default useChatConnection;
