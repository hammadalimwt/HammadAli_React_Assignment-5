import React, { useState } from "react";

const ProductLike = ({ productName }) => {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes((prev) => prev + 1);
  };

  return (
    <div className="like-container">
      <h3>{productName}</h3>
      <div className="like-count">❤️ Likes: {likes}</div>
      <button className="like-button" onClick={handleLike}>
        Like
      </button>
    </div>
  );
};

export default ProductLike;