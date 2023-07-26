/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('agape');

// Search for documents in the current collection.
db.getCollection('relations').find({
  _id: ObjectId('64a1a9235a5ec7440f1cf5a8'),
});
