import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <div className="image-wrapper">
        <img src={product.thumbnail} alt={product.title} />
      </div>

      <div className="card-body">
        <h3>{product.title}</h3>
        <p>{product.description.substring(0, 80)}...</p>

        <div className="card-footer">
          <span className="price">${product.price}</span>
          <span className="rating">⭐️ {product.rating}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;