import mongoose from "mongoose";
import Message from "./model";
import Match from "../../modules/match/model";
import User from "../../modules/user/model";
import { t } from "../../assets/translations/index.js";
import { SendMessageInput } from "@bless/types/message/schema";
import { updateUserActivity } from "../user/service";
import { sendExpoPushNotification } from "../notification/service";

export const sendMessage = async (messageInput: SendMessageInput) => {
  let { text, conversationId, senderId, createdAt, image, location, audio, receiverId, title } =
    messageInput;

  const conversationIdO = new mongoose.Types.ObjectId(conversationId);
  const senderIdO = new mongoose.Types.ObjectId(senderId);

  await updateUserActivity(senderId);

  // update chatlist with lastMessage
  await Match.updateOne(
    { _id: conversationIdO },
    {
      $set: {
        lastMessage: {
          text,
          userId: senderIdO,
          createdAt: new Date(createdAt),
        },
      },
    },
  );

  const sender = await User.findById(senderId);

  if (!sender) {
    throw new Error("Sender not found");
  }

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
      conversationId: conversationIdO,
      userData: sender,
    },
  });

  // add message to collection
  const response = await Message.create({
    conversationId: conversationIdO,
    text,
    image,
    audio,
    location,
    userId: senderIdO,
    createdAt: new Date(createdAt),
  });

  return response;
};

export const listMessagesByConversation = async (
  conversationId: string,
  limit?: number,
  skip?: number,
) => {
  const conversationIdO = new mongoose.Types.ObjectId(conversationId);

  const messages = await Message.find(
    { conversationId: conversationIdO },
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
    .skip(skip || 0)
    .limit(limit || 20);

  const messageCount = await Message.find(
    { conversationId: conversationIdO },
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
};
