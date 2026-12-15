import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.mainCont}>
      <section className={styles.hero}>
        <h1>Welcome to CodeIT</h1>
        <p>
          Explore products, manage your tasks, and discover simple web
          applications.
        </p>
        <Link href="/products" className={styles.mainBtn}>
          Explore Products
        </Link>
      </section>
      <hr></hr>

      <section className={styles.feat}>
        <h2>What Can You Do?</h2>

        <div className={styles.cards}>
          <div className={styles.card}>
            <h3>SHOP</h3>
            <p>Explore our collection of products and view their details.</p>
            <Link href="/products">View Products </Link>
          </div>

          <div className={styles.card}>
            <h3>Todo App</h3>
            <p>Organize your daily tasks and keep track of your activities.</p>
            <Link href="/todo">Open Todo App </Link>
          </div>

          <div className={styles.card}>
            <h3>ABOUT</h3>
            <p>
              Learn more about our company and the technologies we use.
            </p>
            <Link href="/about">About Us</Link>
          </div>
        </div>
      </section>
      <hr></hr>
      <section className={styles.about}>
        <h2>Why CodeIT?</h2>
        <p>
          CodeIT is a web development project built with React and Next.js. Our
          goal is to demonstrate modern web technologies through practical and
          interactive features.
        </p>
        <Link href="/about" className={styles.aboutBtn}>
          Learn More About Us
        </Link>
      </section>
      <hr></hr>
    </main>
  );
}
