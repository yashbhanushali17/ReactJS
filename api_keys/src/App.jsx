import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  //API use for fetch data from the backend to display in front end
  // data can be fetch through 2 ways 
      //1 fetch 
      //2 axios -it is 3rd party function , easier but have to import


    //with fetch

      // const getdata=async ()=>{
      //  const response= await fetch('https://jsonplaceholder.typicode.com/todos') // here i give a random data api of json placholder website
      //  const data=await response.json() 
      //  console.log(data) // this asyncronis process so it will give promis pending coz its take time due to  multiple processes
      //   //we have solution for that we will use async and await it will stop the process at fetch linee till we dont get all data
      // //we use json funtion there for get data im json form but it will also asyncronis so we have to use await there too
      // }

    //with axios

      // at first we have to install and import axios to use it 
      //  have to give command npm i axios
     const [data,setdata] =useState([]) // made for store that fetched data in array
      const getdata =async () =>{
      //  const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
        const response =await axios.get('https://picsum.photos/v2/list') // this api key of lorem picsum
        // console.log(response.data)
        setdata(response.data) // set all data in data array now i can show data anywhere i want
      }
    return (
    <div>
      <button onClick={getdata}>Get data</button>
      <div>
        {data.map(function(elem,idx){
          return<h4 key={idx}>hello , {elem.author}</h4>
        })}
      </div>
    </div>
  )
}

export default App
