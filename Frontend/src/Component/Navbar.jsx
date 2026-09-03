 import "../Styles/Navbar.css";
 import { NavLink } from "react-router-dom";


function Navbar(){
    return(

    <nav className="navbar">
      <div className="logo">
        <h2>LibraryMS</h2>
      </div>
      
      <ul className="nav-Links">
      <li><NavLink to="/">Home</NavLink> </li>
      <li><NavLink to="/books">Books</NavLink></li>
      <li><NavLink to="/members">Member</NavLink></li>
      <li><NavLink to="/issuebook">Issue Book</NavLink></li>
      <li><NavLink to="/login">Login</NavLink></li></ul>
    </nav>
    

    );
}

export default Navbar;