import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios"

function App() {
  const [data, setData] = useState([])
  const [userInput, setUserInput] = useState("")

  async function searchBook(name){
    const res = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${name}`)
    setData(res.data.items || [])

  } 

  useEffect(() => {
    const timer = setTimeout(() => {
      if (userInput.trim()) {
        searchBook(userInput);
      } else {
        setData([]);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [userInput]);

  console.log("data =",data)
  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input 
        type="text"
        className="input-box"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
      />
      <ul>
        {data.map(value => <li key={value.id}>{value.volumeInfo.title}</li>)}
      </ul>
    </div>
  )
}

export default App;
