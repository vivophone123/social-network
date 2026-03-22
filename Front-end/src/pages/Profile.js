import { useState } from "react";
import api from "../api";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [username, setUsername] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(user?.avatar || "");

  // 🔥 update profile
  const handleSave = async () => {
    try {
      const res = await api.put(`/auth/update/${user._id}`, {
        username,
        email,
      });

      localStorage.setItem("user", JSON.stringify(res.data));
      alert("Profile updated ✅");
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 upload avatar
  const handleAvatar = () => {
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = async () => {
      try {
        const res = await api.put("/auth/avatar", {
          userId: user._id,
          avatar: reader.result,
        });

        localStorage.setItem("user", JSON.stringify(res.data));
        setPreview(res.data.avatar);

        alert("Avatar updated 🖼️");
      } catch (err) {
        console.log(err);
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-gradient-to-br from-black via-slate-900 to-blue-950 min-h-screen text-white flex justify-center items-center">

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl w-full max-w-md shadow-xl">

        <h2 className="text-2xl mb-4 text-blue-400 text-center">
          👤 Profile
        </h2>

        {/* 🔥 Avatar */}
        <div className="flex flex-col items-center mb-4">
          {preview ? (
            <img
              src={preview}
              className="w-24 h-24 rounded-full object-cover border-2 border-blue-400 mb-2"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-3xl mb-2">
              {username?.[0] || "U"}
            </div>
          )}

          <input
            type="file"
            onChange={(e) => {
              setFile(e.target.files[0]);
              setPreview(URL.createObjectURL(e.target.files[0]));
            }}
            className="text-sm"
          />

          <button
            onClick={handleAvatar}
            className="mt-2 text-sm text-blue-400 hover:underline"
          >
            Upload Avatar
          </button>
        </div>

        {/* 🔥 Username */}
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-black/40 border border-white/10"
          placeholder="Username"
        />

        {/* 🔥 Email */}
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-black/40 border border-white/10"
          placeholder="Email"
        />

        {/* 🔥 Save */}
        <button
          onClick={handleSave}
          className="w-full bg-blue-600 py-2 rounded-xl hover:bg-blue-500 transition"
        >
          Save Changes
        </button>

      </div>
    </div>
  );
}