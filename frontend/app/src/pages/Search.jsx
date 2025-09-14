import axios from 'axios'
import React, { useState } from 'react'

const Search = () => {

  const[query,setQuery]=useState("")
  const [result,setResult]=useState([])

  const handlessearch = async () => {
    const token=localStorage.getItem("token")
    const res= await axios.post("http://localhost:5000/api/contacts/search",{q:query},{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    setResult(res.data)
  }


  return (
    <div>
      <input type="text" placeholder='search contact' value={query} onChange={setQuery(e.target.value)} />
      <button onClick={handlessearch}>search</button>

     <ul>
        {results.map((c, i) => (
          <li key={i}>
            <b>{c.name}</b> 
            {" "}({c.categoryLetter}) 
            - {c.emails?.join(", ")} 
            - {c.phones?.join(", ")} 
            {c.tags?.length > 0 && <> - Tags: {c.tags.join(", ")}</>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Search
