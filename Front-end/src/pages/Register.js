import { useState } from "react";
import api from "../api";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.email || !form.password) {
      setMessage("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    try {
      const res = await api.post("/auth/register", form);
      setMessage("สมัครสมาชิกสำเร็จ ✅");
      setForm({ username: "", email: "", password: "" });
    } catch (err) {
      setMessage("สมัครไม่สำเร็จ ❌");
      console.log(err);
    }
  };

  return (
    <div className="bg-gradient-to-br from-black via-slate-900 to-blue-950 min-h-screen flex items-center justify-center text-white">

      <form
        onSubmit={handleSubmit}
        className="bg-black/60 p-8 rounded-2xl w-96 border border-blue-900 shadow-xl"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-500">
          สมัครสมาชิก
        </h2>

        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          className="w-full mb-4 p-2 rounded bg-slate-800"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full mb-4 p-2 rounded bg-slate-800"
        />

        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full mb-4 p-2 rounded bg-slate-800"
        />

        <button className="w-full bg-blue-600 py-2 rounded hover:bg-blue-500">
          สมัครสมาชิก
        </button>

        {message && (
          <p className="text-center mt-4 text-sm text-gray-300">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

export default Register;