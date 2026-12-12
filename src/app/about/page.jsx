import styles from "./page.module.css";
import React from "react";
const About = () => {
  return (
    <main className={styles.mainCont}>
      <h1>About CodeIT</h1>

      <p>
        Welcome to CodeIT! This website was created as a project to demonstrate
        modern web development using Next.js and React.
      </p>

      <h2>What We Do</h2>
      <p>
        Our website provides a simple and user-friendly experience where
        visitors can explore products, view product details, and manage
        information.
      </p>

      <h2>Our Features</h2>
      {/* <ul>
        <li>Browse a collection of products.</li>
        <li>View detailed product information.</li>
        <li>Add, update, and delete products.</li>
        <li>Manage tasks using our Todo App.</li>
        <li>Simple and easy-to-use navigation.</li>
      </ul> */}

      <h2>Our Goal</h2>
      <p>
        Our goal is to create a functional and organized website while
        demonstrating practical programming skills and modern web development
        technologies.
      </p>

      <h2>Technologies Used</h2>
      <p>React, Next.js, JavaScript, CSS, and API integration.</p>

      <h2>Thank You!</h2>
      <p>
        Thank you for visiting CodeIT. We hope you enjoy exploring our website!
      </p>
    </main>
  );
};

export default About;
