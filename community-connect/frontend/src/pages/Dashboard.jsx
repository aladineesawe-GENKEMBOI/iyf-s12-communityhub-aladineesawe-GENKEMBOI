import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [comments, setComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      const response = await API.get("/posts");
      setPosts(response.data);
    } catch {
      setError("Unable to load community posts.");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async (e) => {
    e.preventDefault();

    try {
      await API.post("/posts", { content });
      setContent("");
      fetchPosts();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create post.");
    }
  };

  const deletePost = async (id) => {
    try {
      await API.delete(`/posts/${id}`);
      fetchPosts();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete post.");
    }
  };

  const fetchComments = async (postId) => {
    try {
      const response = await API.get(`/comments/${postId}`);

      setComments((previous) => ({
        ...previous,
        [postId]: response.data,
      }));
    } catch {
      setError("Unable to load comments.");
    }
  };

  const addComment = async (postId) => {
    const text = commentInputs[postId]?.trim();

    if (!text) return;

    try {
      await API.post(`/comments/${postId}`, {
        content: text,
      });

      setCommentInputs((previous) => ({
        ...previous,
        [postId]: "",
      }));

      fetchComments(postId);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add comment.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2>Community Connect</h2>

        <div>
          <Link to="/profile">My Profile</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="dashboard-content">
        <h1>Hello, {user?.name}!</h1>
        <p>Welcome to your community. Share your thoughts today.</p>

        <form className="create-post" onSubmit={createPost}>
          <h3>Create a Post</h3>

          <textarea
            placeholder="What's happening in your community?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <button type="submit">Publish Post</button>
        </form>

        {error && <p className="error">{error}</p>}

        <section className="community-feed">
          <h2>Community Feed</h2>

          {posts.map((post) => (
            <article className="post-card" key={post._id}>
              <h3>{post.author?.name || "Community Member"}</h3>

              <p>{post.content}</p>

              <small>
                {new Date(post.createdAt).toLocaleString()}
              </small>

              {post.author?._id === user?.id && (
                <button onClick={() => deletePost(post._id)}>
                  Delete
                </button>
              )}

              <div className="comments">
                <button onClick={() => fetchComments(post._id)}>
                  View Comments
                </button>

                {(comments[post._id] || []).map((comment) => (
                  <p key={comment._id}>
                    <strong>{comment.author?.name}:</strong>{" "}
                    {comment.content}
                  </p>
                ))}

                <div className="comment-form">
                  <input
                    placeholder="Write a comment..."
                    value={commentInputs[post._id] || ""}
                    onChange={(e) =>
                      setCommentInputs((previous) => ({
                        ...previous,
                        [post._id]: e.target.value,
                      }))
                    }
                  />

                  <button onClick={() => addComment(post._id)}>
                    Comment
                  </button>
                </div>
              </div>
            </article>
          ))}

          {posts.length === 0 && (
            <p>No posts yet. Be the first to share something!</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;