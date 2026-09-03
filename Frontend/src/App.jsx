import { Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar";
import Sidebar from "./Component/Sidebar";

import Dashboard from "./Pages/Dashboard";
import Books from "./Pages/Books";
import Addbook from "./Pages/Addbook";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";

function App() {
    return (
        <Routes>

            
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            
            <Route
                path="*"
                element={
                    <>
                        <Navbar />

                        <div style={{ display: "flex" }}>
                            <Sidebar />

                            <main style={{ flex: 1 }}>
                                <Routes>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/dashboard" element={<Dashboard />} />
                                    <Route path="/books" element={<Books />} />
                                    <Route path="/addbooks" element={<Addbook />} />
                                </Routes>
                            </main>
                        </div>
                    </>
                }
            />

        </Routes>
    );
}

export default App;