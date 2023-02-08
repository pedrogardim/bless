import { useState, useEffect, useCallback } from 'react';
import io from 'socket.io-client';
import config from '../../../../config';
import { loadMessages, addMessage } from '@store/messagesSlice';
import { loadMatches } from '@store/matchesSlice';
import { useSelector, useDispatch } from 'react-redux';
import { sendPushNotification } from '../../../../utils/notificationsUtils';

const socket = io(config.socketUrl);

const useChatConnection = conversation => {
  const [typingText, setTypingText] = useState(socket.connected);
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const initConnection = useCallback(() => {
    dispatch(loadMessages(conversation._id));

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
  }, [dispatch, appUser._id, conversation._id]);

  const closeConnection = useCallback(() => {
    // socket.disconnect({
    //   senderId: appUser._id,
    // });
    socket.emit('close', {
      senderId: appUser._id,
    });
  }, [appUser._id]);

  const sendMessage = message => {
    socket.emit('message', {
      ...message[0],
      conversationId: conversation._id,
      senderId: appUser._id,
      receiverId: conversation.userData._id,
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
      receiverId: conversation.userData._id,
      title: conversation.userData.name,
      text: message[0].text,
      data: {
        type: 'message',
        conversationId: conversation._id,
        userData: appUser,
      },
    });
  };

  useEffect(() => {
    initConnection();
    return () => {
      closeConnection();
    };
  }, [initConnection, closeConnection, appUser]);

  return { sendMessage, typingText };
};

export default useChatConnection;
