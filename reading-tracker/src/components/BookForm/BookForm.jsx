import React, { useState } from "react";

const BookForm = ({ addBook }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        addBook(title, author);
      }}
    >
      <input
        onChange={(e) => {
          setTitle(e.target.value);
        }}
        value={title}
        type="text"
        name="title"
      />
      <input
        onChange={(e) => {
          setAuthor(e.target.value);
        }}
        value={author}
        type="text"
        name="author"
      />

      <button type="submit">Add book</button>
    </form>
  );
};

export default BookForm;
