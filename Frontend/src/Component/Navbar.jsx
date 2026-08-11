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
      <li>Books</li>
      <li>Members</li>
      <li>Issued Book</li>
      <li>Login</li></ul>
    </nav>
    

    );
}

export default Navbar;