import React from 'react'
import { useNavigate } from 'react-router-dom'

// a nav bar for explantion of use navigate which helps to redirect to pages by clicking on button

const Navbar2 = () => {
   const navigate = useNavigate()
  return (
    <div className=' bg-pink-300'>
        <button onClick={()=>{
            navigate('/') // this will take u to home page on click
        }} className='bg-emerald-300 rounded m-3 py-2 px-6 font-medium '>Return to Home page</button>
        <button onClick={()=>{
            navigate(-1) // this will take u to prev page 
        }} className='bg-emerald-300 rounded m-3 py-2 px-6 font-medium '>Back</button>
        <button onClick={()=>{
            navigate(+1) // this will take u to next page 
        }} className='bg-emerald-300 rounded m-3 py-2 px-6 font-medium '>Next</button>
      
    </div>
  )
}

export default Navbar2
