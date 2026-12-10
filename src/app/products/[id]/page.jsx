import { React } from "react";
import styles from "./page.module.css";
export const instant = false;
import Image from "next/image";

const ProductPage = async ({ params }) => {
  const { id } = await params;

  const response = await fetch(`https://code-it-project.vercel.app/api/products?category=${id}`);
  const { title, image, description, price } = await response.json();
  const isImg = await fetch(image);
  return (
    <main className={styles.mainCont}>
      <div className={styles.productCont}>
        <div className={styles.imgCont}>
          <Image
            src={isImg.ok ? image : "/images/placeholder.png"}
            alt={title}
            width={400}
            height={300}
            className={styles.productImage}
            loading={"eager"}
          />
        </div>
        <div className={styles.productInfoCont}>
          <h2>{title}</h2>
          <p>{description}</p>
          <span>{price}$</span>
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
