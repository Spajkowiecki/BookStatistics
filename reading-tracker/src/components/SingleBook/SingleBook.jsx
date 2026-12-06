import React from "react";
import styles from "./SingleBook.module.scss";

const SingleBook = ({ book }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.singleBook}>
        <h3>{book.title}</h3>
        <p>Author: {book.author}</p>
        <p>Status: {book.completed ? "Completed" : "Not Completed"}</p>
      </div>
    </div>
  );
};

export default SingleBook;
