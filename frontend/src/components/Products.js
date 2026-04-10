import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = () => {
    axios
      .get("https://test-render-netlify.onrender.com/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>📦 Products</h2>

      {products.map((p) => (
        <div
          key={p._id}
          style={{
            border: "1px solid gray",
            margin: 10,
            padding: 10,
            display: "inline-block",
            width: 200,
          }}
        >
          <h3>{p.name}</h3>
          <p>{p.price} DA</p>

          <img
            src={p.image}
            alt="product"
            width="120"
          />
        </div>
      ))}
    </div>
  );
};

export default Products;