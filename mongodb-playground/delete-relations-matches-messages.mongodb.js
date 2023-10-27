/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('agape');

db.getCollection('relations').deleteMany({});

db.getCollection('messages').deleteMany({});

db.getCollection('matches').deleteMany({});
