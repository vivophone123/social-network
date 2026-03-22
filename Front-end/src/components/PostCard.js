export default function PostCard({ post, onLike }) {
  return (
    <div className="card">
      <p>{post.text}</p>
      <button onClick={() => onLike(post._id)}>
        ❤️ {post.likes.length}
      </button>
    </div>
  );
}