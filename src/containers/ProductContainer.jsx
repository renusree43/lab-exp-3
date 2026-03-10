import React, { useEffect, useState } from "react";
import ProductList from "../components/ProductList";
import ProductSkeleton from "../components/ProductSkeleton";
import { trackFetch } from "../utils/fetchTracker";

const ProductContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://dummyjson.com/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      // Async + Promise chain combined
      const data = await response.json().then((res) => res);

      const info = trackFetch(); // Closure memory

      setMeta(info);
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="app-container">
    <h1 className="main-title">✨ Product Showcase</h1>

    {meta && (
      <div className="meta-box">
        <span>Attempts: {meta.attempts}</span>
        <span>Last Fetch: {meta.lastFetched}</span>
      </div>
    )}

    {loading && <ProductSkeleton />}
    {error && <p className="error">{error}</p>}
    {!loading && !error && <ProductList products={products} />}
  </div>
);

};

export default ProductContainer;