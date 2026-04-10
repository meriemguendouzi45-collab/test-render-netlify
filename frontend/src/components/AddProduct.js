import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("image", image);

    axios
      .post("http://localhost:5000/api/products", formData)
      .then(() => {
        alert("Product added ✅");
        window.location.reload();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>➕ Add Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="name"
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="price"
          onChange={(e) => setPrice(e.target.value)}
        />
        <br /><br />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <br /><br />

        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddProduct;