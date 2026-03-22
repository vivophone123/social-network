const router = require("express").Router();
const Message = require("../models/Message");


// 🔥 SEND MESSAGE
router.post("/send", async (req, res) => {
  try {
    const { senderId, receiverId, text } = req.body;

    if (!senderId || !receiverId || !text) {
      return res.status(400).json({ msg: "Missing data" });
    }

    const message = new Message({
      senderId,
      receiverId,
      text,
    });

    const saved = await message.save();
    res.status(201).json(saved);

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});


// 🔥 GET CHAT BETWEEN 2 USERS
router.get("/:user1/:user2", async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { senderId: req.params.user1, receiverId: req.params.user2 },
        { senderId: req.params.user2, receiverId: req.params.user1 }
      ]
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});


// 🔥 GET ALL CHAT ของ user (เพิ่มให้)
router.get("/user/:id", async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { senderId: req.params.id },
        { receiverId: req.params.id }
      ]
    }).sort({ createdAt: -1 });

    res.json(messages);

  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;