import boom from 'boom';
import mongoose from 'mongoose';
import Message from '../models/messageModel.js';
import Match from '../models/matchModel.js';

exports.saveMessage = function (req, res) {
  let { message } = req.body;
  onSaveMessage(message)
    .then(res => res.json({ status: 'ok' }))
    .catch(err => res.json({ status: 'error', message: err }));
};

exports.onSaveMessage = message => {
  console.log('saving message...', message);

  let { text, conversationId, senderId, createdAt, image, location } = message;
  conversationId = mongoose.Types.ObjectId(conversationId);
  senderId = mongoose.Types.ObjectId(senderId);

  Match.updateOne(
    { _id: conversationId },
    {
      $set: {
        lastMessage: { text, userId: senderId, createdAt: Date(createdAt) },
      },
    },
  )
    .then(status => {
      return Message.create({
        conversationId,
        text,
        image,
        location,
        userId: senderId,
        createdAt: new Date(createdAt),
      })
        .then(status => console.log(status))
        .catch(err => console.log(err));
    })
    .catch(err => res.json({ status: 'error', message: err }));
};

exports.getMessages = function (req, res) {
  let conversationId = req.params.conversationId;
  conversationId = mongoose.Types.ObjectId(conversationId);
  Message.find(
    { conversationId: conversationId },
    {
      _id: 1,
      text: 1,
      location: 1,
      image: 1,
      createdAt: 1,
      'user._id': '$userId',
    },
  )
    .sort({ createdAt: -1 })
    .then(messages => {
      res.json(messages);
    })
    .catch(e => {
      console.log(e);
      res.json(e);
    });
};
