import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/">Home</Link> |{" "}
      <Link to="/create">Create Post</Link> |{" "}
      <Link to="/myposts">My Posts</Link> |{" "}
      <Link to="/profile">Profile</Link> |{" "}
      <button onClick={logout}>Logout</button>
    </nav>
  );
}

export default Navbar;