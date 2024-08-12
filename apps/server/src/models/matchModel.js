import mongoose from "mongoose";

// Setup schema
var matchSchema = mongoose.Schema({
  match: Array,
  createdAt: Date,
  lastMessage: Object,
  deleted: Boolean,
  isInstant: Boolean,
});

export default mongoose.model("Match2", matchSchema);
