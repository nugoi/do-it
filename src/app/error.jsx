"use client";
import React from "react";
import styles from "./error.module.css";

function Error({ error, reset }) {
  console.log(error);
  return (
    <div className="errorCont">
      <h2>{error.message}</h2>
      <button onClick={() => reset()}>Click To retry</button>
    </div>
  );
}

export default Error;
