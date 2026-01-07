
//context api 

  //1st we have to create a context where we will centralize the data like we created a themecontext file for centralize the data of theme
  
  //2nd we will wrap our app jsx in main with context so your data can access by all components. like here i wrapped my app.jsx in main with themecontext.
  
  //3rd now after we wrap app than we will get themecontext in screen coz its parent of app and app is child of themecontext this 
    // is a problem so for solve that we will pass props in themecontext that props.children it will show app.jsx now

  //4th we will create context in themecontext now after creating context we will export it

  //5th after creating context we will provide data with data provider.

  //6th we can access the data from any component by using usecontext in that component . for ex im accessing context from navbar1
import { useState } from 'react'
import Navbar1 from './components/Navbar1'
import Button from './components/Button'

const App = () => {
  return (
    <div>
      <Navbar1/>
      <Button />  
    </div>
  )
}

export default App



// //a example of technique to pass data from child to parent

// import React, { useState } from 'react'
// import Nav from './Nav'

// const App = () => {
//   // small technique for send data child to parent means send data nav to app.
//   const [theme,settheme]=useState('light')
//   return (
//     <div style={{padding:10}}>
//       <h1>the theme is {theme}</h1>
//       <Nav theme={theme} settheme={settheme} /> 
//       {/* here i pass both theme and settheme so we will make changes in child page and will send data in parent page */}
//     </div>
//   )
// }

// export default App
