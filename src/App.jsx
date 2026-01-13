import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [books, setBooks] = useState([]);

  const handleSearch = async () => {
    if (!input) return;

    const response = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${input}`
    );
    setBooks(response.data.items);
  };

  useEffect(() => {
    handleSearch();
  }, [input]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a book name..."
      />
      <ul>
        {books.map((book) => {
          return <li key={book.id}>{book.volumeInfo.title}</li>;
        })}
      </ul>
    </div>
  );
}

export default App;
