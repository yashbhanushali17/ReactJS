import React, { useContext } from 'react'
import { themeDataContext } from '../context/Themecontext'

const Button = () => {
   const [theme,settheme]= useContext(themeDataContext)
  return (
    <div>
      <button onClick={()=>{
        if(theme=='light'){
        settheme('dark')}
        else{
            settheme('light')
        }
      }}>change theme</button>
    </div>
  )
}

export default Button
