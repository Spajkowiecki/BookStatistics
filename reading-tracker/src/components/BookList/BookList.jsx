import React, { useState } from "react";
import styles from "./BookList.module.scss";
import SingleBook from "../SingleBook/SingleBook.jsx";
import BookForm from "../BookForm/BookForm.jsx";

import { nanoid } from "nanoid";
import BooksFiltering from "../BooksFiltering/BooksFiltering.jsx";

const initialBooks = [
  {
    id: 1,
    title: "Wiedźmin: Ostatnie życzenie",
    author: "Andrzej Sapkowski",
    completed: true,
  },
  {
    id: 2,
    title: "Wiedźmin: Miecz przeznaczenia",
    author: "Andrzej Sapkowski",
    completed: false,
  },
  {
    id: 3,
    title: "Hobbit",
    author: "J.R.R. Tolkien",
    completed: true,
  },
  {
    id: 4,
    title: "Władca Pierścieni: Drużyna Pierścienia",
    author: "J.R.R. Tolkien",
    completed: false,
  },
  {
    id: 5,
    title: "Diuna",
    author: "Frank Herbert",
    completed: true,
  },
  {
    id: 6,
    title: "Mesjasz Diuny",
    author: "Frank Herbert",
    completed: false,
  },
  {
    id: 7,
    title: "Harry Potter i Kamień Filozoficzny",
    author: "J.K. Rowling",
    completed: true,
  },
  {
    id: 8,
    title: "Harry Potter i Komnata Tajemnic",
    author: "J.K. Rowling",
    completed: false,
  },
  {
    id: 9,
    title: "Lśnienie",
    author: "Stephen King",
    completed: true,
  },
  {
    id: 10,
    title: "To",
    author: "Stephen King",
    completed: false,
  },
  {
    id: 11,
    title: "1984",
    author: "George Orwell",
    completed: true,
  },
  {
    id: 12,
    title: "Folwark zwierzęcy",
    author: "George Orwell",
    completed: false,
  },
  {
    id: 13,
    title: "Zbrodnia i kara",
    author: "Fiodor Dostojewski",
    completed: true,
  },
  {
    id: 14,
    title: "Mistrz i Małgorzata",
    author: "Michaił Bułhakow",
    completed: false,
  },
  {
    id: 15,
    title: "Solaris",
    author: "Stanisław Lem",
    completed: true,
  },
];

const BookList = () => {
  const [books, setBooks] = useState(initialBooks);
  const [filter, setFilter] = useState(0);

  const [search, setSearch] = useState("");

  const addNewBook = (title, author) => {
    const newBook = {
      id: nanoid(),
      title,
      author,
      completed: false,
    };

    setBooks((prevBooks) => {
      return [...prevBooks, newBook];
    });
  };

  const handleFilter = (value) => {
    if (value === 0) {
      console.log(0);
      return setFilter(0);
    }
    if (value === 1) {
      console.log(1);
      return setFilter(true);
    }
    if (value === 2) {
      console.log(2);
      return setFilter(false);
    }
  };

  const handleSearch = (value) => {
    const searchValue = value.trim().toLowerCase();

    return searchValue;
  };

  const searchFilter = (value, filter) => {
    const myValue = value.trim().toLowerCase();

    if (myValue == "") {
      return books;
    }

    return books.filter((searchedBook) => {
      const searchTitle = searchedBook.title
        .trim()
        .toLowerCase()
        .includes(myValue);
      const searchAuthor = searchedBook.author
        .trim()
        .toLowerCase()
        .includes(myValue);

      const matchSearch = searchTitle || searchAuthor;
      const matchStatus = filter === 0 || searchedBook.completed === filter;

      return matchSearch && matchStatus;
    });
  };

  const filteredBooks = searchFilter(search, filter);

  return (
    <div>
      <h2>Book List</h2>
      <BookForm addBook={addNewBook} />
      <BooksFiltering setFilter={handleFilter} />
      <input
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        value={search}
        type="text"
        placeholder="wyszukaj książkę"
      />
      <p>
        Przeczytane książki:
        {books.filter((book) => book.completed === true).length}
      </p>
      <ul className={styles.bookList}>
        {filteredBooks.map((book) => {
          return (
            <li key={book.id} id={book.id}>
              <SingleBook book={book} />
              <div className={styles.userControls}>
                <button
                  onClick={() => {
                    setBooks((prevBooks) => {
                      return prevBooks.map((myBook) => {
                        if (myBook.id === book.id) {
                          return { ...myBook, completed: !myBook.completed };
                        }

                        return myBook;
                      });
                    });
                  }}
                >
                  Mark as Completed
                </button>
                <button
                  onClick={() => {
                    if (!book) {
                      return console.log("Book not found");
                    }

                    console.log(book.title);
                    setBooks((prevBooks) => {
                      return prevBooks.filter(
                        (myBook) => myBook.id !== book.id,
                      );
                    });
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default BookList;
