import React from "react";
import Link from "next/link";
import styles from "./not-found.module.css";
const NotFound = () => {
  return (
    <div className={styles.notFoundCont}>
      <h1 className={styles.notFounfContWarningSign}>404</h1>
      <h1>Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/" className={styles.notFoundBtn}>
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
