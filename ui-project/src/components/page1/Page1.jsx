//first we will crete basic structure of 2 pages for website page1 and page2 jsx all their components will call inside them and those page 1 and page 2 will be called in app.jsx file to show on website
import React from 'react'
import Navbar from './Navbar'
import Page1content from './Page1content'

const Page1 = (props) => {
  return (
    <div className='h-screen w-full'>
      <Navbar />
      <Page1content users={props.users} />
    </div>
  )
}

export default Page1
