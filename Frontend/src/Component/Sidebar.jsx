 import "../Styles/Sidebar.css";
 import { NavLink } from "react-router-dom";   

function Sidebar() {
    return(
        <>
        <aside className="Sidebar">
            <h3>Menu</h3>
            <ul>
                <li> <NavLink to="/dashboard"> Dashboard </NavLink></li>
                <li><NavLink to="/books"> Books </NavLink></li>
                <li><NavLink to="/addbooks"> Add Books </NavLink></li>
                <li><NavLink to="/members"> Members</NavLink></li>
                <li><NavLink to="/issuebook"> Issued Books </NavLink></li>
                <li> <NavLink to="/returnbooks"> Return Books </NavLink></li>
            </ul>
        </aside>
        </>
    );

}

export default Sidebar;