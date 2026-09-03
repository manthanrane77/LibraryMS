
import Button from "../Component/Button";
import "../Styles/Dashboard.css";

function   Dashboard() {
    return(
        <>
            <div>
                <>
        <div className="dashboard">
            <h1 className="upper">Dashboard</h1>

            <p  className="upper"> Welcome to the Library Management</p>
            <div className="cards">
                <div className="card">
                    <h2>120</h2>
                    <p>Books</p>
                </div>
                <div className="card">
                    <h2>57</h2>
                    <p>Members</p>
                </div>
                <div className="card">
                    <h2>30</h2>
                    <p>Issued Books</p>
                </div>
            </div>
            
        </div>
       
        </>
    
                
            </div>
            <Button text="Add Book" color="green" />
        </>
    );
}

export default Dashboard;