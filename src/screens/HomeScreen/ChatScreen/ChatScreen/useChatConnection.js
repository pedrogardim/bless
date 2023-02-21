import { useState, useEffect, useCallback } from 'react';
import io from 'socket.io-client';
import config from '../../../../config';
import { loadMessages, addMessage } from '@store/messagesSlice';
import { loadMatches } from '@store/matchesSlice';
import { useSelector, useDispatch } from 'react-redux';
import { sendPushNotification } from '../../../../utils/notificationsUtils';

import { pickOrTakePictureAsync } from '../../../../utils/mediaUtils';
import { authRequest } from '../../../../utils/http';
import { useFocusEffect } from '@react-navigation/native';
import { clearChat } from '@store/messagesSlice';

const socket = io(config.socketUrl);

const useChatConnection = ({ matchId, userData }) => {
  const dispatch = useDispatch();
  const [typingText, setTypingText] = useState(socket.connected);
  const [completeUserData, setCompleteUserData] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const { appUser } = useSelector(state => state.appUser);

  const initConnection = useCallback(() => {
    dispatch(loadMessages(matchId));

    socket.emit('init', {
      senderId: appUser._id,
    });

    socket.on('message', message => {
      const newMessage = {
        createdAt: message.createdAt,
        text: message.text,
        user: {
          _id: message.senderId,
        },
        _id: message.msgId,
        image: message.image,
        location: message.location,
      };
      dispatch(addMessage(newMessage));
      dispatch(loadMatches(appUser._id));
      setTypingText(null);
    });

    socket.on('isTyping', message => {
      setTypingText(message.text);
    });
  }, [dispatch, appUser._id, matchId]);

  const closeConnection = useCallback(() => {
    socket.emit('close', {
      senderId: appUser._id,
    });
    socket.off('message');
    socket.off('isTyping');
  }, [appUser._id]);

  const sendMessage = message => {
    socket.emit('message', {
      ...message[0],
      conversationId: matchId,
      senderId: appUser._id,
      receiverId: userData._id,
      createdAt: new Date(),
      msgId: message[0]._id,
      messageType: message[0].image ? 'image' : null,
    });
    const newMessage = {
      ...message[0],
      createdAt: message[0].createdAt.toISOString(),
      messageType: message[0].image ? 'image' : null,
      sent: true,
    };
    dispatch(addMessage(newMessage));
    dispatch(loadMatches(appUser._id));
    sendPushNotification({
      receiverId: userData._id,
      title: appUser.name,
      text: message[0].text,
      data: {
        type: 'message',
        conversationId: matchId,
        userData: appUser,
      },
    });
  };

  useFocusEffect(
    useCallback(() => {
      const getCompleteUser = async () => {
        const response = await authRequest(`users/${userData._id}`);
        setCompleteUserData(response.data);
      };
      getCompleteUser();
      return () => {
        dispatch(clearChat());
      };
    }, [dispatch, userData._id]),
  );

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

  useEffect(() => {
    initConnection();
    return () => {
      closeConnection();
    };
  }, [initConnection, closeConnection, appUser]);

  return {
    sendMessage,
    typingText,
    sendImage,
    isUploading,
    completeUserData,
  };
};

export default useChatConnection;
