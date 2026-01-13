import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios"
import { DebounceInput } from 'react-debounce-input'

function App() {
  const [data, setData] = useState([])
  const [userInput, setUserInput] = useState("")

  async function searchBook(name){
    const res = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${name}`)
    setData(res.data.items || [])
  } 

  useEffect(() => {
    searchBook(userInput);
  }, [userInput]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <DebounceInput 
        minLength={2}
        debounceTimeout={500}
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
