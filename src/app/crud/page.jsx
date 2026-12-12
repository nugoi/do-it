"use client";
import React, { useState } from "react";
import styles from "./page.module.css";

const Crud = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [id, setId] = useState("");

  const createProduct = async () => {
    const response = await fetch("https://do-it-rho-six.vercel.app/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        title,
        description,
        category,
        price,
        image,
      }),
    });
    console.log(await response.json());
  };
  
  const updateProduct = async () => {
    const response = await fetch("https://do-it-rho-six.vercel.app/api/products/", {
      method: "PUT",
      body: JSON.stringify({ id, title, description, category, price, image }),
    });

    const finalResponseFromApi = await response.json();
    console.log(finalResponseFromApi);
  };

  const deleteProduct = async () => {
    const response = await fetch(`https://do-it-rho-six.vercel.app/api/products/?id=${id}`, {
      method: "DELETE"
    });
    const finalResponseFromApi = await response.json();
    console.log(finalResponseFromApi);
  };

  const submitProduct = async (e) => {
    await createProduct();
    setTitle("");
    setDescription("");
    setCategory("");
    setPrice("");
  };

  return (
    <main className={styles.mainCont}>
      <label htmlFor="title">Product Title:</label>
      <input
        value={title}
        type="text"
        name="product title"
        id="title"
        placeholder="title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        value={description}
        type="text"
        name="product description"
        placeholder="description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        value={category}
        type="text"
        name="product category"
        placeholder="category"
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        value={price}
        type="number"
        name="price"
        placeholder="price"
        onChange={(e) => setPrice(Number(e.target.value))}
      />
      <input
        value={image}
        type="text"
        name="image"
        placeholder="product image url"
        onChange={(e) => setImage(e.target.value)}
      />
      <input
        value={id}
        type="number"
        name="id"
        placeholder="product id"
        onChange={(e) => setId(Number(e.target.value))}
      />
      <button className={styles.btn} onClick={submitProduct}>
        Submit new Product
      </button>{" "}
      <button className={styles.btn} onClick={updateProduct}>
        Update specific Product
      </button>
      <button className={styles.btn} onClick={deleteProduct}>
        Delete specific Product
      </button>
    </main>
  );
};

export default Crud;
