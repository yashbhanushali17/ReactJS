import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Navbar1 from './components/Navbar1'
import Footer from './components/Footer'
import Pagenotfound from './pages/Pagenotfound'
import Products from './pages/Products' 
import Mens from './pages/Mens'
import Womens from './pages/Womens'
import Courses from './pages/Courses'
import Coursedetails from './pages/Coursedetails'
import Navbar2 from './components/Navbar2'

const App = () => {
  return (

  //basic routing 

    // <div>
    //   <Navbar />
    // <Routes>
    //   <Route path='/' element={<Home/>}/>
    //   <Route path='/About' element={<About/>}/>
    //   <Route path='/Contact' element={<Contact/>}/>
    // </Routes>
    // </div>

    //nested routing
      <div className='h-screen bg-black text-white'>
        <Navbar1 />
        <Navbar2 />
       <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        {/* <Route path='/product' element={<Products />}/> */}
        <Route path='/courses' element={<Courses/>}/>
        
      {/* we want dynamic routing like after courses we write any path in url we want to reach at course details page */}
        <Route path='/courses/:cid' element={<Coursedetails/>}/> 
      {/* now after this courses i write anything in url ill be redirect into cource details page */}
        {/* we have to use ':' after / than we can give name anything we want like i gave id here */}
        
      {/* nested routes */}
        {/* <Route path='/product/men' element={<Mens />} />
        <Route path='/product/women' element={<Womens />} /> */}

      {/* other good way of routing */}
          <Route path='/product' element={<Products />}>
            <Route path='men' element={<Mens />} />
        ````<Route path='women' element={<Womens />} />
          </Route>

        <Route path='*' element={<Pagenotfound />} /> 
        {/* '*' is for the path which are not in your routes and user search for it , when user type some page that is not there than this will take user no found page route */}
       </Routes>
        <Footer />
      </div>
  )
}

export default App
