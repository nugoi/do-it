import React from "react";
import styles from "@/app/products/page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";

const ProductPage = async ({ params, searchParams }) => {
  //  "use cache";

  const { category } = await searchParams;
  const { id } = await params;
  console.log(category);
//ჩვენი api ბმული
  // http://localhost:3000/api/products?category=${category}
  //სერვერის მხარეს fetching:

  const Products = await fetch(
    `http://fakestoreapi.com/products`,
  );
  const ParsedData = await Products.json();

  //client-ის მხარის fetching:

  return (
    <main className={styles.mainCont}>
      <h1>Products list </h1>
      <div className={styles.productListCont}>
        {ParsedData?.map((Product, index, array) => {
          return (
            <ProductCard
              title={Product.title}
              imageUrl={Product.image}
              Price={Product.price}
            />
          );
        })}
      </div>
    </main>
  );
};

export default ProductPage;
