import { useEffect, useState, useCallback } from "react";
import api from "../api";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);

  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState({});

  // 💬 Load comment
  const fetchComments = useCallback(async (postId) => {
    try {
      const res = await api.get(`/comments/${postId}`);
      setComments((prev) => ({
        ...prev,
        [postId]: res.data,
      }));
    } catch (err) {
      console.log(err);
    }
  }, []);

  // 🔥 โหลดโพสต์
  const fetchPosts = useCallback(async () => {
    try {
      const res = await api.get("/posts");
      const data = res.data.reverse();

      setPosts(data);

      data.forEach((post) => {
        fetchComments(post._id);
      });
    } catch (err) {
      console.log(err);
    }
  }, [fetchComments]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // 🔥 สร้างโพสต์
  const handlePost = async () => {
    if (!content.trim() && !file) return;

    try {
      let image = "";
      let video = "";

      if (file) {
        const reader = new FileReader();

        reader.onloadend = async () => {
          if (file.type.includes("image")) image = reader.result;
          if (file.type.includes("video")) video = reader.result;

          await api.post("/posts", {
            content,
            image,
            video,
          });

          setContent("");
          setFile(null);
          fetchPosts();
        };

        reader.readAsDataURL(file);
      } else {
        await api.post("/posts", { content });

        setContent("");
        fetchPosts();
      }
    } catch (err) {
      console.log(err);
    }
  };

  // ❤️ Like
  const handleLike = async (id) => {
    try {
      await api.put(`/posts/${id}/like`, {
        userId: "demoUser",
      });
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  // 💬 Comment
  const handleComment = async (postId) => {
    if (!commentText[postId]?.trim()) return;

    try {
      await api.post("/comments", {
        postId,
        text: commentText[postId],
      });

      setCommentText({
        ...commentText,
        [postId]: "",
      });

      fetchComments(postId);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-gradient-to-br from-black via-slate-900 to-blue-950 min-h-screen text-white">

      {/* 🔥 Navbar */}
      <Navbar />

      <div className="flex">

        {/* 🔥 Sidebar */}
        <div className="w-64 h-screen p-6 border-r border-white/10 hidden md:block">
          <h1 className="text-blue-500 text-2xl font-bold mb-6">SocialX</h1>

          <div className="space-y-4 text-gray-300">
            <Link to="/" className="block hover:text-blue-400">🏠 Home</Link>
            <Link to="/chat" className="block hover:text-blue-400">💬 Chat</Link>
            <Link to="/groups" className="block hover:text-blue-400">👥 Groups</Link>
          </div>
        </div>

        {/* 🔥 Main */}
        <div className="flex-1 flex justify-center px-4 py-6">

          <div className="w-full max-w-2xl space-y-6">

            {/* 🔥 Create Post */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-xl">

              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-3 rounded-xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="What's on your mind?"
              />

              {/* Preview */}
              {file && (
                <div className="mt-3">
                  {file.type.includes("image") && (
                    <img
                      src={URL.createObjectURL(file)}
                      className="rounded-xl max-h-60 w-full object-cover"
                    />
                  )}
                  {file.type.includes("video") && (
                    <video
                      src={URL.createObjectURL(file)}
                      className="rounded-xl max-h-60 w-full"
                      controls
                    />
                  )}
                </div>
              )}

              <div className="flex justify-between items-center mt-3">
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="text-sm text-gray-400"
                />

                <button
                  onClick={handlePost}
                  className="bg-blue-600 px-5 py-2 rounded-xl font-semibold hover:bg-blue-500 transition"
                >
                  Post
                </button>
              </div>
            </div>

            {/* 🔥 Posts */}
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-lg hover:shadow-blue-900/40 transition"
              >

                {/* 👤 User + Avatar */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    {post.user?.avatar ? (
                      <img
                        src={post.user.avatar}
                        className="w-10 h-10 rounded-full object-cover border border-blue-400"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                        {post.user?.username?.[0] || "U"}
                      </div>
                    )}

                    {/* online dot */}
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border border-black"></span>
                  </div>

                  <div>
                    <p className="text-blue-400 font-semibold text-sm">
                      {post.user?.username || "User"}
                    </p>
                    <p className="text-xs text-gray-400">just now</p>
                  </div>
                </div>

                {/* Content */}
                <p className="mt-3 text-gray-200">{post.content}</p>

                {/* Image */}
                {post.image && (
                  <img
                    src={post.image}
                    className="mt-3 rounded-xl w-full object-cover max-h-[400px]"
                  />
                )}

                {/* Video */}
                {post.video && (
                  <video
                    controls
                    className="mt-3 rounded-xl w-full max-h-[400px]"
                  >
                    <source src={post.video} />
                  </video>
                )}

                {/* Actions */}
                <div className="flex gap-6 mt-4 text-sm text-gray-400">

                  <button
                    onClick={() => handleLike(post._id)}
                    className="hover:text-blue-400 transition transform hover:scale-110"
                  >
                    ❤️ {post.likes?.length || 0}
                  </button>

                  <button
                    onClick={() => fetchComments(post._id)}
                    className="hover:text-blue-400"
                  >
                    💬 Comment
                  </button>
                </div>

                {/* Comment */}
                <div className="mt-3">
                  <input
                    value={commentText[post._id] || ""}
                    onChange={(e) =>
                      setCommentText({
                        ...commentText,
                        [post._id]: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleComment(post._id);
                    }}
                    className="w-full p-2 rounded-lg bg-black/40 border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Write a comment..."
                  />

                  <div className="mt-2 space-y-2">
                    {comments[post._id]?.map((c) => (
                      <div
                        key={c._id}
                        className="bg-black/40 px-3 py-2 rounded-xl text-sm text-gray-300"
                      >
                        {c.text}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;