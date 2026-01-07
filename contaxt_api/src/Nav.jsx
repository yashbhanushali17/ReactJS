//a example of technique to pass data from child to parent

import React from 'react'

const Nav = (props) => {
  return (
    <div>
      <button onClick={()=>{
        if(props.theme =='light'){
            props.settheme('dark')
        }
        else{
            props.settheme('light')
        }
      }} >change theme</button>
    </div>
  )
}

export default Nav
