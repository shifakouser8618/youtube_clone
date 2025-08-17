import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaYoutube, FaSearch, FaUserCircle, FaMoon, FaSun } from "react-icons/fa";
import "./Navbar.css";
import { ThemeContext } from "../context/ThemeContext";
function Navbar() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const navigate = useNavigate();
  const { theme, toggle } = useContext(ThemeContext);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg px-3" style={{ background: theme === "dark" ? "#071024" : "#212529", color: "#fff" }}>
      <Link className="navbar-brand d-flex align-items-center text-white" to="/">
        <FaYoutube size={28} color="red" className="me-2" />
        YouTube Clone
      </Link>

      <form className="d-flex mx-auto" onSubmit={handleSearch}>
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-outline-light" type="submit">
          <FaSearch />
        </button>
      </form>

      <div className="d-flex align-items-center gap-3">
        <div style={{ cursor: "pointer" }} onClick={toggle}>
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </div>
        <FaUserCircle size={28} />
      </div>
    </nav>
  );
}

export default Navbar;
