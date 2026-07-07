import boom from "boom";
import mongoose from "mongoose";
import Message from "../models/messageModel.js";
import Match from "../../modules/match/model";
import User from "../../modules/user/model";
import { updateUserActivity } from "./userController.js";
import { sendExpoPushNotification } from "../modules/notification/service";
import { t } from "../../assets/translations/index.js";

export const addMessage = async (req, reply) => {
  try {
    let { message } = req.body;
    const response = await onAddMessage(message);
    return response;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const onAddMessage = async (message) => {
  try {
    // console.log("saving message...", message);

    let { text, conversationId, senderId, createdAt, image, location, audio, receiverId, title } =
      message;
    conversationId = mongoose.Types.ObjectId(conversationId);
    senderId = mongoose.Types.ObjectId(senderId);
    updateUserActivity(senderId);

    // update chatlist with lastMessage
    const response = await Match.updateOne(
      { _id: conversationId },
      {
        $set: {
          lastMessage: {
            text,
            userId: senderId,
            createdAt: new Date(createdAt),
          },
        },
      },
    );

    const sender = await User.findById(senderId);

    await sendExpoPushNotification({
      receiverId,
      title: sender.profile.firstName,
      text: image
        ? t(sender.language)["notifications"]["photo"]
        : audio
        ? t(sender.language)["notifications"]["audio"]
        : text,
      data: {
        type: "message",
        conversationId,
        userData: sender,
      },
    });

    // add message to collection
    const response2 = await Message.create({
      conversationId,
      text,
      image,
      audio,
      location,
      userId: senderId,
      createdAt: new Date(createdAt),
    });

    // console.log(response2);
    return response2;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getMessages = async (req, reply) => {
  try {
    let { conversationId } = req.params;
    const { limit, skip } = req.query;

    conversationId = mongoose.Types.ObjectId(conversationId);

    const messages = await Message.find(
      { conversationId },
      {
        _id: 1,
        text: 1,
        location: 1,
        image: 1,
        createdAt: 1,
        audio: 1,
        "user._id": "$userId",
      },
    )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const messageCount = await Message.find(
      { conversationId },
      {
        _id: 1,
        text: 1,
        location: 1,
        image: 1,
        createdAt: 1,
        audio: 1,
        "user._id": "$userId",
      },
    ).count();

    return { messages, messageCount };
  } catch (err) {
    throw boom.boomify(err);
  }
};
