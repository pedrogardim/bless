import mongoose from 'mongoose';
import { userSchema } from './userModel.js';

// Setup schema
export const deletedUserSchema = mongoose.Schema({
  user: userSchema,
  matches: [Object],
  relations: [Object],
  deletedBy: String,
  deletedAt: Date,
});

// Export Contact model
export default mongoose.model('DeletedUser', deletedUserSchema);
