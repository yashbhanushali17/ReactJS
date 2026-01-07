import React from 'react'

const App = () => {
  const submithandler =(e)=>{ //here we will receive e that pass from form funtion and will prevent default bevaiour of form page reloading.
    e.preventDefault()
    console.log("form submitted")
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submithandler(e)
      }}>
        <input type="text" placeholder='enter your name ' />
        <button>submit</button>
      </form>
    </div>
  )
}

export default App
