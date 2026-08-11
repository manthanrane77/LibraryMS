import React, { useState } from "react";
import "../Styles/addbook.css";
function AddBooks() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    publisher: "",
    publicationYear: "",
    quantity: "",
    description: "",
  });

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Book Details:", book);

    alert("Book added successfully!");

    setBook({
      title: "",
      author: "",
      isbn: "",
      category: "",
      publisher: "",
      publicationYear: "",
      quantity: "",
      description: "",
    });
  };

  return (
    <div className="add-book-page">

      <div className="add-book-header">
        <h1>Add New Book</h1>
        <p>Enter the details of the new book</p>
      </div>

      <form className="add-book-form" onSubmit={handleSubmit}>

        {/* Book Title */}
        <div className="form-field">
          <label>Book Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter book title"
            value={book.title}
            onChange={handleChange}
            required
          />
        </div>

        {/* Author */}
        <div className="form-field">
          <label>Author Name</label>
          <input
            type="text"
            name="author"
            placeholder="Enter author name"
            value={book.author}
            onChange={handleChange}
            required
          />
        </div>

        {/* ISBN */}
        <div className="form-field">
          <label>ISBN</label>
          <input
            type="text"
            name="isbn"
            placeholder="Enter ISBN"
            value={book.isbn}
            onChange={handleChange}
            required
          />
        </div>

        {/* Category */}
        <div className="form-field">
          <label>Category</label>

          <select
            name="category"
            value={book.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Fiction">Fiction</option>
            <option value="Non-Fiction">Non-Fiction</option>
            <option value="Science">Science</option>
            <option value="Technology">Technology</option>
            <option value="History">History</option>
            <option value="Biography">Biography</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Publisher */}
        <div className="form-field">
          <label>Publisher</label>
          <input
            type="text"
            name="publisher"
            placeholder="Enter publisher name"
            value={book.publisher}
            onChange={handleChange}
            required
          />
        </div>

        {/* Publication Year */}
        <div className="form-row">

          <div className="form-field">
            <label>Publication Year</label>
            <input
              type="number"
              name="publicationYear"
              placeholder="Enter year"
              value={book.publicationYear}
              onChange={handleChange}
              min="1000"
              max="9999"
              required
            />
          </div>

          {/* Quantity */}
          <div className="form-field">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              placeholder="Enter quantity"
              value={book.quantity}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

        </div>

        {/* Description */}
        <div className="form-field description-field">
          <label>Book Description</label>

          <textarea
            name="description"
            placeholder="Enter book description"
            value={book.description}
            onChange={handleChange}
            rows="5"
            required
          ></textarea>
        </div>

        {/* Button */}
        <div className="button-container">
          <button type="submit" className="add-book-button">
            Add Book
          </button>
        </div>

      </form>
    </div>
  );
}

export default AddBooks;