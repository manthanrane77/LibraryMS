import Searchbar from "../Component/Searchbar";
import "../Styles/Book.css";
import Button from "../Component/Button";
function Books(){
    const books=[
        {
            id: 1,
            title: "Java Programming",
            author: "James Gosling",
            category: "Programming",
            status: "Available",
        },
        {
            id: 2,
            title: "React Basics",
            author: "Jordan Walke",
            category: "Web Development",
            status: "Issued",
        },
        {
            id: 3,
            title: "Spring Boot",
            author: "Craig Walls",
            category: "Backend",
            status: "Available",
        },
    ];
    return (
        <>
        <div className="books-container">
            <h1>Books</h1>
            <p>List of Books</p>
            <Searchbar />

            <table className="books-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Category</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {
                    books.map((books) => (
                        <tr key={books.id}>
                            <td>{books.id}</td>
                            <td>{books.title}</td>
                            <td>{books.author}</td>
                            <td>{books.category}</td>
                            <td>
                                <span className={books.status === "Available" ? "status-available" : "status-issued"}>
                                    {books.status}
                                </span>
                            </td>
                        </tr>

                    

                    ))};
                    
                </tbody>
            </table>
        </div>
        <Button text="Click me" color="red" />
        </>
    );
}
export default Books;