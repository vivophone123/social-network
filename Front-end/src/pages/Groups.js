import { useEffect, useState } from "react";
import api from "../api";

export default function Groups() {
  const [groups, setGroups] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchGroups = async () => {
    const res = await api.get("/groups");
    setGroups(res.data);
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const join = async (id) => {
    await api.put(`/groups/${id}/join`, {
      userId: user._id
    });
    fetchGroups();
  };

  const leave = async (id) => {
    await api.put(`/groups/${id}/leave`, {
      userId: user._id
    });
    fetchGroups();
  };

  return (
    <div className="bg-black min-h-screen text-white p-6">
      <h2 className="text-xl mb-4">Groups</h2>

      {groups.map(g => (
        <div key={g._id} className="bg-gray-800 p-4 mb-2 rounded">
          <p>{g.name}</p>

          <button onClick={() => join(g._id)} className="mr-2">
            Join
          </button>

          <button onClick={() => leave(g._id)}>
            Leave
          </button>
        </div>
      ))}
    </div>
  );
}