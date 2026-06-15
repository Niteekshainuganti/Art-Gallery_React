import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ArtContext } from "../context/ArtContext";

function Navbar() {
  const { favorites } = useContext(ArtContext);

  return (
    <nav className="navbar">
      <h2>ART Gallery</h2>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/gallery">Gallery</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li style={{ color: "gold", fontWeight: "bold" }}>
          Favorites ({favorites ? favorites.length : 0})
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;