import { useState } from "react";
import api from "../api";

function Profile() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const userId = localStorage.getItem("userId"); // 🔥

  const handleUpdate = async () => {
    await api.put(`/auth/update/${userId}`, {
      username,
      email,
    });

    alert("Updated!");
  };

  return (
    <div className="p-6 text-white">
      <h1>Profile</h1>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
        className="p-2 bg-slate-800"
      />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 bg-slate-800"
      />

      <button onClick={handleUpdate}>
        Save
      </button>
    </div>
  );
}

export default Profile;