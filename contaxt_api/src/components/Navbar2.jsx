import React, { useContext } from 'react'
import { themeDataContext } from '../context/Themecontext'

const Navbar2 = () => {
  //here i use usecontext for get theme here for change it
  // const data = useContext(themeDataContext)
  const [theme,settheme] = useContext(themeDataContext) // we can get like this d structured way to so we can just give name while call it now with theme.theme like that

  return (
    <div className='nav2'>
      <h4>Home</h4>
      <h4>About</h4>
      <h4>Contact</h4>
      <h4>Services</h4>
      <h4>{theme}</h4>
    </div>
  )
}

export default Navbar2
