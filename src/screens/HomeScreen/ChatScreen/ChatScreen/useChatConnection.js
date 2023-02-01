import { useState, useEffect, useCallback } from 'react';
import io from 'socket.io-client';
import config from '../../../../config';
import { onLoadMessages, addMessage } from '../../../../store/messagesSlice';
import { useSelector, useDispatch } from 'react-redux';

const socket = io(config.socketUrl);

const useChatConnection = conversation => {
  const [typingText, setTypingText] = useState(socket.connected);
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const initConnection = useCallback(() => {
    dispatch(onLoadMessages(conversation._id));

    socket.emit('init', {
      senderId: appUser._id,
    });

    socket.on('message', message => {
      const newMessage = {
        createdAt: message.createdAt.toISOString(),
        text: message.text,
        user: {
          _id: message.senderId,
        },
        _id: message.msgId,
        image: message.image,
        location: message.location,
      };
      dispatch(addMessage(newMessage));
      //TODO
      //this.props.updateMatches(appUser._id);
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
    socket.emit('disconnect', {
      senderId: appUser._id,
    });
  }, [appUser._id]);

  const sendMessage = message => {
    console.log(message);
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

    //TODO
    //this.props.updateMatches(appUser._id);
  };

  useEffect(() => {
    initConnection();
    return () => {
      closeConnection();
    };
  }, [initConnection, closeConnection]);

  return { sendMessage, typingText };
};

export default useChatConnection;
