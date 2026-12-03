import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
function HomePage() {
  const [data, setData] = useState([])
  useEffect({},)
  //  async function fetchData() {
     try {
       const data = await axios.get("https://jsonplaceholder.typicode.com/posts")
       //  console.log(data.data)
       setData(data.data)
      
     } catch (error) {
      console.error(error.message)
     }
   }
  
  return (
    <>
      <h1>wel come to the home page </h1>
      <button onClick={fetchData}> click Here</button>
      {
        data.map((post) => {
          return (
            <div key={post.id}>
              <h4>{post.title}</h4>
              <p>{ post.body}</p>
            </div>
          )
        })
      }
    </>
  )
}
export default HomePage