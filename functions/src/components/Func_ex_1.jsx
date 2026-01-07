import React from 'react'

const Func_ex_1 = () => {

    function inputchange(value){  //the elem which we pass from that function we will recieve here with the name value
        console.log(value)// here we will get the value that we will type on textbox 
    }
  return (
    <div>
      <input onChange={function(elem){ 
        inputchange(elem.target.value) //here we will call function in another function so it dont call it self directly without change
      }} type="text" placeholder='enter value' />
    </div>
  )
}

export default Func_ex_1
