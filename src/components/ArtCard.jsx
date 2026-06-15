import React, { useContext } from "react";
import { ArtContext } from "../context/ArtContext";
import { Link } from "react-router-dom";

function ArtCard(props) {
  const { favorites, setFavorites } = useContext(ArtContext);

  const addFavorite = () => {
    const exists = favorites.find((item) => item.id === props.id);

    if (!exists) {
      setFavorites([
        ...favorites,
        {
          id: props.id,
          title: props.title,
        },
      ]);

      alert(`${props.title} added to favorites!`);
    } else {
      alert("Already in favorites!");
    }
  };

  return (
    <div className="card">
      <img src={props.image} alt={props.title} />

      <div className="card-content">
        <h3>{props.title}</h3>

        <p>
          <strong>Artist:</strong> {props.artist}
        </p>

        <h4>{props.price}</h4>

        <button className="fav-btn" onClick={addFavorite}>
          Add Favorite
        </button>

        <br />
        <br />

        <Link to={`/gallery/${props.id}`}>
          
        </Link>
      </div>
    </div>
  );
}

export default ArtCard;