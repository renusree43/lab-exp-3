import React from "react";

const ProductSkeleton = () => {
  return (
    <div className="grid">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="card skeleton-card">
          <div className="skeleton-img shimmer"></div>
          <div className="skeleton-text shimmer"></div>
          <div className="skeleton-text short shimmer"></div>
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;