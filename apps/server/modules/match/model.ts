import { HydratedDocument, Schema, model } from "mongoose";
import { Match } from "@bless/types/match/type";

export type MatchDocument = HydratedDocument<Match>;

const matchSchema = new Schema<Match>({
  match: Array,
  createdAt: Date,
  lastMessage: Object,
  deleted: Boolean,
  isInstant: Boolean,
});

export default model<Match>("Match", matchSchema);
