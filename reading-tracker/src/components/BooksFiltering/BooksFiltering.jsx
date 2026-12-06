import React, { useState } from "react";

const BooksFiltering = ({ setFilter }) => {
  return (
    <div>
      <button
        onClick={() => {
          setFilter(0);
        }}
      >
        All
      </button>
      <button
        onClick={() => {
          setFilter(1);
        }}
      >
        Completed
      </button>
      <button
        onClick={() => {
          setFilter(2);
        }}
      >
        Not Completed
      </button>
    </div>
  );
};

export default BooksFiltering;
