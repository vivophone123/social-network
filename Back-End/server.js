require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully ✅"))
  .catch((err) => {
    console.error("MongoDB error ❌:", err);
    process.exit(1);
  });

// ROUTES
app.use("/api/auth", require("./routes/auth"));
app.use("/api/posts", require("./routes/posts"));
app.use("/api/comments", require("./routes/comments"));
app.use("/api/groups", require("./routes/groups"));
app.use("/api/chat", require("./routes/chat"));

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});


// =========================
// 🔥 SOCKET.IO (เพิ่มตรงนี้)
// =========================

const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

let onlineUsers = [];

// socket logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // add user
  socket.on("addUser", (userId) => {
    if (!onlineUsers.some((u) => u.userId === userId)) {
      onlineUsers.push({ userId, socketId: socket.id });
    }
    io.emit("getUsers", onlineUsers);
  });

  // send message
  socket.on("sendMessage", ({ senderId, receiverId, text }) => {
    const user = onlineUsers.find((u) => u.userId === receiverId);

    if (user) {
      io.to(user.socketId).emit("getMessage", {
        senderId,
        text,
      });
    }
  });

  // disconnect
  socket.on("disconnect", () => {
    onlineUsers = onlineUsers.filter(
      (u) => u.socketId !== socket.id
    );
    io.emit("getUsers", onlineUsers);
  });
});

// ❗ เปลี่ยนจาก app.listen → server.listen
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} 🚀`);
});