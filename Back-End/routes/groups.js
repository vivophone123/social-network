const router = require("express").Router();
const mongoose = require("mongoose");

const GroupSchema = new mongoose.Schema({
  name: String,
  members: [String]
});

const Group = mongoose.model("Group", GroupSchema);

// create
router.post("/", async (req, res) => {
  const group = new Group({
    name: req.body.name,
    members: []
  });
  await group.save();
  res.json(group);
});

// get all
router.get("/", async (req, res) => {
  const groups = await Group.find();
  res.json(groups);
});

// join
router.put("/:id/join", async (req, res) => {
  const group = await Group.findById(req.params.id);

  if (!group.members.includes(req.body.userId)) {
    group.members.push(req.body.userId);
  }

  await group.save();
  res.json(group);
});

// leave
router.put("/:id/leave", async (req, res) => {
  const group = await Group.findById(req.params.id);

  group.members = group.members.filter(m => m !== req.body.userId);

  await group.save();
  res.json(group);
});

module.exports = router;