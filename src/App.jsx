import "./App.css";
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import debounce from "lodash.debounce";

function BookList({ books, loading, input }) {
  if (!input) return <li>โปรดพิมพ์เพื่อค้นหาหนังสือ</li>;
  if (loading) return <li>กำลังค้นหาหนังสือ...</li>;
  if (books.length === 0)
    return <li>ไม่พบรายการหนังสือที่เกี่ยวข้องกับคำค้นหา</li>;

  return books.map((book) => <li key={book.id}>{book.volumeInfo.title}</li>);
}

function App() {
  const [input, setInput] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!input) {
      setBooks([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://www.googleapis.com/books/v1/volumes?q=${input}`,
          { signal: controller.signal }
        );
        setBooks(response.data.items || []);
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error(error);
          setBooks([]);
        }
      } finally {
        setLoading(false);
      }
    };

    const debouncedFetch = debounce(fetchBooks, 300);
    debouncedFetch();

    return () => {
      debouncedFetch.cancel();
      controller.abort();
    };
  }, [input]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        id="bookSearch"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="โปรดพิมพ์ที่นี่..."
      />
      <ul>
        <BookList books={books} loading={loading} input={input} />
      </ul>
    </div>
  );
}


export default App;
