// this is example 1 for understanding useeffect

import React, { use, useEffect, useState } from 'react'

const App = () => {
  const [num1,setnum1] =useState(0)
  const [num2,setnum2] =useState(0)
  useEffect(function(){   // here useeffect use to handle all side processes nicely here it is example for it
      console.log('useeffect is working')
  },[num1]) // here we can see that useffect function is dependent on num1 so this function only work when the num1 state will be change
  //this is what useeffect do its control those side things while main rendering of the react is going on after those main rendiring useffect run its side task

  return (
    <div>
      <h1>num1 is {num1}</h1>
      <h1>num2 is {num2}</h1>
      <button onMouseEnter={()=>{
        setnum1(num1+1)
      }}
      onMouseLeave={()=>{
        setnum2(num2+10)
      }}>hover</button>    
    </div>
  )
}

export default App