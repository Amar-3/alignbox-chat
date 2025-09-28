const db = require("../config/db");

const Message = {
  getAll: (callback) => {
    db.query("SELECT * FROM messages ORDER BY timestamp ASC", callback);
  },
  create: (username, message, callback) => {
    db.query("INSERT INTO messages (username, message) VALUES (?, ?)", [username, message], callback);
  }
};

module.exports = Message;
