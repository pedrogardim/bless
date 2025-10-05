import { Schema, model } from "mongoose";
import { Relation } from "@vine/types/relation/type";

const relationSchema = new Schema<Relation>({
  swipes: [],
});

export default model("Relation", relationSchema);
