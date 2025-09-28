const Message = require("../models/messageModel");

exports.getMessages = (req, res) => {
    Message.getAll((err, rows) => {
        if (err) return res.status(500).json({ error: "DB error" });
        res.json(rows);
    });
};

exports.createMessage = (req, res) => {
    const { username = "Anonymous", message = "" } = req.body;
    Message.create(username, message, (err, result) => {
        if (err) return res.status(500).json({ error: "Insert failed" });
        res.status(201).json({ id: result.insertId, username, message, timestamp: new Date() });
    });
};
