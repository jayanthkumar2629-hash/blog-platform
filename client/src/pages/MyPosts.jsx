import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/posts/my-posts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deletePost = async (postId) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Post deleted successfully");

      fetchMyPosts();
    } catch (error) {
      console.log(error);
      alert("Failed to delete post");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Posts</h1>

      {posts.length === 0 ? (
        <p>No posts found</p>
      ) : (
        posts.map((post) => (
          <div
            key={post._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "5px",
            }}
          >
            <h2>{post.title}</h2>

            <p>{post.content}</p>

            <div style={{ marginTop: "10px" }}>
              <Link to={`/edit/${post._id}`}>
                <button>Edit Post</button>
              </Link>

              <button
                onClick={() => deletePost(post._id)}
                style={{ marginLeft: "10px" }}
              >
                Delete Post
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyPosts;