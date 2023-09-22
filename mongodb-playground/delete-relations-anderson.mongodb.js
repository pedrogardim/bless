/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('agape');

// Search for documents in the current collection.
db.getCollection('relations').deleteMany({
  _id: ObjectId('65040b5811dac3519036930d'),
});

// Search for documents in the current collection.
db.getCollection('relations').deleteMany({
  _id: ObjectId('64fff7103710cfb6536cbc8b'),
});

db.getCollection('relations').deleteMany({
  _id: ObjectId('64fd9d38fc9399a51566313f'),
});
