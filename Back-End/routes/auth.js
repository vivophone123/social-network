const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json("Please fill all fields");
    }

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json("Email already used");

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashed,
      avatar: "", // 🔥 default avatar
    });

    const saved = await user.save();

    res.json({
      _id: saved._id,
      username: saved.username,
      email: saved.email,
      avatar: saved.avatar, // 🔥 ส่ง avatar
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json("User not found");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json("Wrong password");

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar, // 🔥 ส่ง avatar
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

// ================= UPDATE PROFILE =================
router.put("/update/:id", async (req, res) => {
  try {
    const { username, email } = req.body;

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { username, email },
      { new: true }
    );

    res.json({
      _id: updated._id,
      username: updated.username,
      email: updated.email,
      avatar: updated.avatar, // 🔥 ส่งกลับ
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

// ================= UPDATE AVATAR =================
router.put("/avatar", async (req, res) => {
  try {
    const { userId, avatar } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json("User not found");

    user.avatar = avatar;

    await user.save();

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

// ================= FORGOT =================
router.post("/forgot", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(404).json("User not found");

    const token = crypto.randomBytes(32).toString("hex");

    user.resetToken = token;
    user.resetTokenExpire = Date.now() + 1000 * 60 * 10;

    await user.save();

    res.json({
      msg: "Reset link generated",
      token,
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

// ================= RESET =================
router.post("/reset/:token", async (req, res) => {
  try {
    const user = await User.findOne({
      resetToken: req.params.token,
      resetTokenExpire: { $gt: Date.now() }
    });

    if (!user) return res.status(400).json("Token invalid or expired");

    const hashed = await bcrypt.hash(req.body.password, 10);

    user.password = hashed;
    user.resetToken = undefined;
    user.resetTokenExpire = undefined;

    await user.save();

    res.json("Password updated");

  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;