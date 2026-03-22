const router = require("express").Router();
const Post = require("../models/Post");

console.log("POSTS ROUTE LOADED");

router.use((req, res, next) => {
  console.log("HIT POSTS ROUTE");
  next();
});

// POST
router.post("/", async (req, res) => {
  console.log("BODY:", req.body);

  try {
    const newPost = new Post({
      content: req.body.content,
    });

    const saved = await newPost.save();
    res.json(saved);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

module.exports = router;