import React from "react";
import ProductCard from "./Productcard";

const ProductList = ({ products }) => {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;