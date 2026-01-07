import React, { useContext } from 'react'
import Navbar2 from './Navbar2'
import { themeDataContext } from '../context/Themecontext'
// import Themecontext, { themedatacontext } from '../context/Themecontext'

const Navbar1 = () => {
//  const data= useContext(themedatacontext)// here inside we will give a name of our context from where we wanna get our data
//  console.log(data) // here i recieve data
const [theme,settheme]=useContext(themeDataContext)  
 return (
  
    <div className={theme}>
      <h2>Cohort  </h2> 
      {/* //{data} */}
      <Navbar2/>

    </div>
  )
}

export default Navbar1
