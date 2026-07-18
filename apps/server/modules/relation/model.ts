import { Schema, model } from "mongoose";
import { Relation } from "@bless/types/relation/type";

const relationSchema = new Schema<Relation>({
  swipes: [
    {
      uid: { type: Schema.Types.ObjectId, ref: "User" },
      type: { type: String, enum: ["like", "dislike", "superlike"] },
      createdAt: { type: Date, default: Date.now },
    },
  ],
});

export default model("Relation", relationSchema);
