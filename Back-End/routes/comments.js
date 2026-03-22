const router = require("express").Router();
const Comment = require("../models/Comment");


// create comment
router.post("/", async (req, res) => {
  try {
    const newComment = new Comment({
      postId: req.body.postId,
      text: req.body.text,
    });

    const saved = await newComment.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json(err);
  }
});

// get comment
router.get("/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({
      postId: req.params.postId,
    });

    res.json(comments);
  } catch (err) {
    res.status(500).json(err);
  }
});
module.exports = router;