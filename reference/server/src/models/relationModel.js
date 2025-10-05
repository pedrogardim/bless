import mongoose from "mongoose";

// Setup schema
var relationSchema = mongoose.Schema({
  swipes: [],
});

// Export Relation model

// module.exports.get = function(callback, limit) {
//     Relation.find(callback).limit(limit);
// };

export default mongoose.model("Relation2", relationSchema);
