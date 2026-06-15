import React, { createContext, useState } from "react";

export const ArtContext = createContext();

export function ArtProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  return (
    <ArtContext.Provider
      value={{
        favorites,
        setFavorites,
      }}
    >
      {children}
    </ArtContext.Provider>
  );
}