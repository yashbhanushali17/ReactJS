import React, { createContext, useState } from 'react'

export const themeDataContext = createContext()
const Themecontext = (props) => {

    //here now we will do our main task which is to change theme by context api
    const [theme,settheme]= useState('light')

    // console.log(props)
  return (
    <div>
         <themeDataContext.Provider value={[theme,settheme]}> 
            {/* here i will pass theme and settheme so any component can access it */}
            {props.children}
        </themeDataContext.Provider>
    </div>
  )
}

export default Themecontext
        //  <themedatacontext.Provider value='harryy'>
        //     {/* here i pass the value means data */}
        //     {props.children}
        // </themedatacontext.Provider>
