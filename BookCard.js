import React from "react";
import "./BookCard.css";

function BookCard({ book, removeBook }) {
  return (
    <div className="book-card">
      <div>
        <h2>{book.title}</h2>
        <p>by {book.author}</p>
      </div>
      <button className="remove-btn" onClick={() => removeBook(book.id)}>
        Remove
      </button>
    </div>
  );
}

export default BookCard;
