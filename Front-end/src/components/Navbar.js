import { Link } from "react-router-dom";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="sticky top-0 z-50 backdrop-blur bg-black/60 border-b border-blue-900 px-6 py-3 flex justify-between items-center">

      {/* 🔥 Logo */}
      <h2 className="text-blue-500 font-bold text-xl tracking-wide">
        SocialX
      </h2>

      {/* 🔥 Menu */}
      <div className="flex items-center gap-6 text-sm text-gray-300">

        <Link to="/" className="hover:text-blue-400 transition">
          Home
        </Link>

        <Link to="/chat" className="hover:text-blue-400 transition">
          Chat
        </Link>

        <Link to="/groups" className="hover:text-blue-400 transition">
          Groups
        </Link>

        {/* 👤 Profile + Avatar */}
        <Link
          to="/profile"
          className="flex items-center gap-2 hover:text-blue-400 transition"
        >
          <div className="relative">

            {/* 🔥 Avatar */}
            {user?.avatar ? (
              <img
                src={user.avatar}
                className="w-8 h-8 rounded-full object-cover border border-blue-400"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                {user?.username?.[0] || "U"}
              </div>
            )}

            {/* 🟢 Online dot */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border border-black animate-pulse"></span>
          </div>

          <span className="text-blue-300">
            {user?.username || "User"}
          </span>
        </Link>

        {/* 🚪 Logout */}
        <button
          onClick={handleLogout}
          className="text-red-400 hover:text-red-300 transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
}