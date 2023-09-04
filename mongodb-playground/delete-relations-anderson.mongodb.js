/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('agape');

// Search for documents in the current collection.
db.getCollection('relations').deleteMany({
  _id: ObjectId('64eb507848eef2cbba77fa5c'),
});

db.getCollection('relations').deleteMany({
  _id: ObjectId('64ed9333e8fae146e3091218'),
});
