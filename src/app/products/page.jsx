import React, { Suspense } from "react";
import styles from "./page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";

export const instant = false;
const ProductPage = async ({ params, searchParams }) => {

  const { category } = await searchParams;

  const products = await fetch(`https://code-it-project.vercel.app/api/products?category=${category}`);
  const parsedData = await products.json();

  return (
    <main className={styles.mainCont}>
      <h1>Product List:</h1>
      <div className={styles.productListCont}>
        {parsedData?.map((product, index, array) => {
          return (
            <ProductCard
              key={product.id}
              title={product.title}
              id={product.id}
              imageUrl={product.image}
              price={product.price}
            />
          );
        })}
      </div>
    </main>
  );
};

export default ProductPage;