import React from 'react'
import Leftcontent from './Leftcontent'
import Right_content from './Right_content'
const Page1content = (props) => {
  return (
    <div className=' pb-15 pt-3 px-17 items-center gap-10 flex h-[90vh]'>
      <Leftcontent />
      <Right_content users={props.users}/>
    </div>
  )
}

export default Page1content
