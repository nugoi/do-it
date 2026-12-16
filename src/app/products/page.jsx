import React from "react";
import styles from "./page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";

export const instant = false;

const ProductPage = async ({ searchParams }) => {
  const { category } = await searchParams;

  const products = await fetch(
    `https://do-it-rho-six.vercel.app/api/products?category=${category || ""}`,
  );

  const parsedData = await products.json();

  if (!products.ok) {
    throw new Error(parsedData.message);
  }

  return (
    <main className={styles.mainCont}>
      <section className={styles.heading}>
        <p className={styles.smallTitle}>CODEIT STORE</p>
        <h1>OUR COLLECTION</h1>
        <p className={styles.description}>
          Discover our collection and find something you love.
        </p>
      </section>

      <div className={styles.productListCont}>
        {parsedData?.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            id={product.id}
            imageUrl={product.image}
            price={product.price}
          />
        ))}
      </div>

      {parsedData.length === 0 && (
        <p className={styles.empty}>No products available.</p>
      )}
    </main>
  );
};

export default ProductPage;
