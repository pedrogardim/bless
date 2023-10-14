/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

import { ObjectId } from '@fastify/mongodb';

// The current database to use.
// use('agape');

// Search for documents in the current collection.
db.getCollection('users').find({
  _id: ObjectId('64fff7103710cfb6536cbc8b'),
});
