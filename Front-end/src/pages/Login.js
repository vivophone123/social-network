import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // 🔥 เก็บ user ลง localStorage
      localStorage.setItem("user", JSON.stringify(res.data));
      localStorage.setItem("userId", res.data._id);

      // 🔥 ไปหน้า Home
      navigate("/");

    } catch (err) {
      alert("Login failed");
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">

      <div className="bg-slate-800 p-6 rounded-xl w-80">
        <h1 className="text-xl mb-4">Login</h1>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 bg-slate-700 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-3 bg-slate-700 rounded"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 py-2 rounded"
        >
          Login
        </button>

        <p className="mt-3 text-sm">
          No account? <Link to="/register">Register</Link>
        </p>

        <p className="text-sm">
          <Link to="/forgot">Forgot password?</Link>
        </p>
      </div>

    </div>
  );
}

export default Login;