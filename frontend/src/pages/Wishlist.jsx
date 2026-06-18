import React, { useState } from "react";

const Wishlist = () => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (course) => {
    if (favorites.includes(course)) {
      setFavorites(favorites.filter((c) => c !== course));
    } else {
      setFavorites([...favorites, course]);
    }
  };

  return (
    <div>
      <button onClick={() => toggleFavorite("Web Development")}>
        ❤️ Add to Wishlist
      </button>

      <div>
        <h2>My Wishlist:</h2>
        {favorites.map((item, i) => (
          <p key={i}>{item}</p>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;