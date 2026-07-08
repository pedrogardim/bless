import { HydratedDocument, Schema, model } from "mongoose";
import { ObjectId } from "@fastify/mongodb";
import { Message } from "@bless/types/message/type";

export type MessageDocument = HydratedDocument<Message>;

var messageSchema = new Schema<Message>({
  conversationId: ObjectId,
  text: String,
  createdAt: Date,
  userId: Object,
  sent: Boolean,
  received: Boolean,
  location: Object,
  image: String,
  audio: String,
});

export default model<Message>("Message", messageSchema);
