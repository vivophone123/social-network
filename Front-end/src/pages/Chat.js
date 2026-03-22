import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function Chat() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);

  const receiverId = "demoUser2";

  useEffect(() => {
    socket.emit("addUser", user._id);

    socket.on("getUsers", (data) => {
      setUsers(data);
    });

    socket.on("getMessage", (data) => {
      setMessages(prev => [...prev, data]);
    });
  }, [user]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const msg = {
      senderId: user._id,
      receiverId,
      text: message
    };

    socket.emit("sendMessage", msg);
    setMessages(prev => [...prev, msg]);
    setMessage("");
  };

  return (
    <div className="bg-gradient-to-br from-black via-slate-900 to-blue-950 min-h-screen text-white p-6">

      <h2 className="text-2xl mb-2 text-blue-400">Realtime Chat</h2>

      <p className="text-green-400 mb-3">
        🟢 Online: {users.length}
      </p>

      <div className="bg-white/5 p-4 rounded-xl h-80 overflow-y-auto space-y-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2 rounded-xl max-w-xs ${
              m.senderId === user._id
                ? "bg-blue-600 ml-auto"
                : "bg-gray-700"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="flex mt-4 gap-2">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-2 rounded bg-slate-800"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}