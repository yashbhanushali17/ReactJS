import React from 'react'
import { useParams } from 'react-router-dom'

const Coursedetails = () => {
    //we use this page to understand dynamic routing 

    // so if we wanna know in which route we get into this page i mean what we write after the courses
    //we have inbuilt func of react for it -- useParams() -- this give parameter
    const parameter = useParams()
    
    //this will give only object
    console.log(parameter)//now when i write any random path in url after courses ill get into this page and in console ill get what i write in that url.
    
    //this will give parameter
    console.log(parameter.cid)
    return ( 
    <div>
      <h1>{parameter.cid} Course details page</h1>
    </div>
  )
}

export default Coursedetails
