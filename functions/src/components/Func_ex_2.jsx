import React from 'react'

const Func_ex_2 = () => {
    function onscrolling(elem){
        if(elem>0){
            console.log("sidha scrolling hori")
        }
        else{
            console.log("ulta scrolling hori")
        }
    }
  return (
    <div onWheel={function(elem){
        onscrolling(elem.deltaY)
    }}>
      <div className='page1'></div>
      <div className='page2'></div>
      <div className='page3'></div>
    </div>
  )
}

export default Func_ex_2
