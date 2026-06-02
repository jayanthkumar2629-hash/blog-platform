import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function PostDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);
      setPost(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${id}`);
      setComments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post(
        `/comments/${id}`,
        { text },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setText("");
      fetchComments();
    } catch (error) {
      console.log(error);
      alert("Failed to add comment");
    }
  };

  const handleLike = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        `/posts/${id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchPost();
    } catch (error) {
      console.log(error);
      alert("Failed to like post");
    }
  };

  if (!post) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{post.title}</h1>

      <p>{post.content}</p>

      <hr />

      <p>
        <strong>Author:</strong> {post.author?.name}
      </p>

      <p>
        <strong>Email:</strong> {post.author?.email}
      </p>

      <p>
        <strong>Likes:</strong> {post.likes?.length || 0}
      </p>

      <button onClick={handleLike}>
        Like / Unlike
      </button>

      <hr />

      <h2>Comments</h2>

      <form onSubmit={addComment}>
        <textarea
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows="4"
          cols="50"
          required
        />

        <br />
        <br />

        <button type="submit">
          Add Comment
        </button>
      </form>

      <hr />

      {comments.length === 0 ? (
        <p>No comments yet</p>
      ) : (
        comments.map((comment) => (
          <div
            key={comment._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <strong>{comment.user?.name}</strong>

            <p>{comment.text}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default PostDetails;