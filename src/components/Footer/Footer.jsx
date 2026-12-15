import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className={styles.Footer}>
      {" "}
      <div className={styles.footerTop}>
        <h2>CodeIT</h2>
        <p>Discover something new.</p>
      </div>
      <hr />
      <nav className={styles.footerLinks}>
        <Link href="/">Home</Link>
        <Link href="/products">Shop</Link>
        <Link href="/about">About</Link>
      </nav>
      <p className={styles.copyright}>© {year} CodeIT. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
