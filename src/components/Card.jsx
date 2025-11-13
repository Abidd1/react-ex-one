import React from "react";
import styles from './Card.module.css';

const Card = () => {
  return (
    <>
    <div className={styles.card}>
      <div>
        <div className={styles.profile}>
          <h1>Image</h1>
        </div>
        <h1>Product Name</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum animi
          consectetur quaerat sed fuga aliquam id sapiente consequatur fugiat
          autem.
        </p>
        <button>Buy Now</button>
        <button>Add to Cart</button>
      </div>
    </div>
    </>
  );
};

export default Card;
