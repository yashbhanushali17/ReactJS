import React, { useState } from 'react'

const App = () => {
  const [name,setname]=useState('')
  const submithandler =(e)=>{ //here we will receive e that pass from form funtion and will prevent default bevaiour of form page reloading.
    e.preventDefault()
    console.log("form submitted ",name)
    setname('')//it will clear the text box again
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submithandler(e)
      }}>
        <input value={name} onChange={(e)=>{
          setname(e.target.value);
        }} type="text" placeholder='enter your name ' />
        <button>submit</button>
      </form>
    </div>
  )
}

export default App
