import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <h1>Welcome to LibraryMS</h1>

          <p>
            Manage books, members, issued books and returns
            easily from one place.
          </p>

          <div className="hero-buttons">
            <Link to="/books" className="home-btn primary-btn">
              View Books
            </Link>

            <Link to="/addbooks" className="home-btn secondary-btn">
              Add New Book
            </Link>
          </div>
        </div>
      </section>


      {/* Features */}
      <section className="home-features">

        <div className="feature-card">
          <h2>Books</h2>
          <p>Manage all books available in the library.</p>
          <Link to="/books">View Books →</Link>
        </div>

        <div className="feature-card">
          <h2>Members</h2>
          <p>Manage library members and their information.</p>
          <Link to="/members">View Members →</Link>
        </div>

        <div className="feature-card">
          <h2>Issued Books</h2>
          <p>Keep track of books issued to members.</p>
          <Link to="/issuedbooks">View Issued Books →</Link>
        </div>

      </section>


      {/* About Section */}
      <section className="home-about">

        <h2>Library Management System</h2>

        <p>
          LibraryMS helps administrators manage books, members,
          book issues and returns in an organized and efficient way.
        </p>

      </section>

    </div>
  );
}

export default Home;