import { Schema, model } from "mongoose";
import { Match } from "@bless/types/match/type";

const matchSchema = new Schema<Match>({
  match: Array,
  createdAt: Date,
  lastMessage: Object,
  deleted: Boolean,
  isInstant: Boolean,
});

export default model("Match", matchSchema);
