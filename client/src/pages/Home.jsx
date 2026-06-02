import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Home.css";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="home">
      <h1>All Posts</h1>

      {posts.length === 0 ? (
        <p>No posts found</p>
      ) : (
        posts.map((post) => (
          <div className="post-card" key={post._id}>
            <h2>
              <Link to={`/posts/${post._id}`}>
                {post.title}
              </Link>
            </h2>

            <p>{post.content}</p>

            <p>
              <strong>Author:</strong> {post.author?.name}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;