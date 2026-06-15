// src/components/Gallery.jsx

/*import React, { useState } from "react";
import ArtCard from "./ArtCard";

function Gallery() {
  const [search, setSearch] = useState("");

  const artData = [
    {
      id: 1,
      title: "Sunset Dream",
      artist: "Aarav Sharma",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1000&auto=format&fit=crop",
      price: "$120",
    },

    {
      id: 2,
      title: "Color Splash",
      artist: "Neha Rao",
      image:
        "https://images.unsplash.com/photo-1564951434112-64d74cc2a2d7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      price: "₹180000",
  
    },

    {
      id: 3,
      title: "Modern Abstract",
      artist: "Riya Patel",
      image:
        "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=1000&auto=format&fit=crop",
      price: "₹22000",
    },

    {
      id: 4,
      title: "Nature Art",
      artist: "Karan Mehta",
      image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop",
      price: "₹50000",
    },
  ];

  const filteredArt = artData.filter((art) =>
    art.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="gallery" id="gallery">
      <h2>Art Collection</h2>

      <input
        type="text"
        placeholder="Search artwork"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="gallery-container">
        {filteredArt.map((art) => (
          <ArtCard
            key={art.id}
            title={art.title}
            artist={art.artist}
            image={art.image}
            price={art.price}
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;*/

import React, { useState } from "react";
import ArtCard from "./ArtCard";

function Gallery() {
  const [search, setSearch] = useState("");

  const artData = [
    {
      id: 1,
      title: "Sunset Dream",
      artist: "Aarav Sharma",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1000&auto=format&fit=crop",
      price: "₹12,000",
    },

    {
      id: 2,
      title: "Color Splash",
      artist: "Neha Rao",
      image:
        "https://images.unsplash.com/photo-1564951434112-64d74cc2a2d7?q=80&w=687&auto=format&fit=crop",
      price: "₹18,000",
    },

    {
      id: 3,
      title: "Modern Abstract",
      artist: "Riya Patel",
      image:
        "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=1000&auto=format&fit=crop",
      price: "₹22,000",
    },

    {
      id: 4,
      title: "Nature Art",
      artist: "Karan Mehta",
      image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop",
      price: "₹50,000",
    },

    {
      id: 5,
      title: "Ocean Blue",
      artist: "Priya Singh",
      image:
        "https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=1000&auto=format&fit=crop",
      price: "₹30,000",
    },

    {
      id: 6,
      title: "Golden Forest",
      artist: "Rahul Verma",
      image:
        "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1000&auto=format&fit=crop",
      price: "₹40,000",
    },
    {
  id: 7,
  title: "Neon Cyberpunk",
  artist: "Vikram Malhotra",
  image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1000&auto=format&fit=crop",
  price: "₹35,000",
},
{
  id: 8,
  title: "Whispering Meadows",
  artist: "Ananya Iyer",
  image: "https://images.unsplash.com/photo-1501472312651-726afe119ff1?q=80&w=1000&auto=format&fit=crop",
  price: "₹16,500",
},
{
  id: 9,
  title: "Liquid Marble",
  artist: "Kabir Dewan",
  image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1000&auto=format&fit=crop",
  price: "₹28,000",
},
  ];

  const filteredArt = artData.filter((art) =>
    art.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="gallery" id="gallery">
      <h2>Art Collection</h2>

      <p>Explore beautiful paintings and digital artworks.</p>

      <input
        type="text"
        placeholder="Search artwork..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="gallery-container">
        {filteredArt.length > 0 ? (
          filteredArt.map((art) => (
            <ArtCard
              key={art.id}
              id={art.id}
              title={art.title}
              artist={art.artist}
              image={art.image}
              price={art.price}
            />
          ))
        ) : (
          <h3>No artwork found.</h3>
        )}
      </div>
    </section>
  );
}

export default Gallery;