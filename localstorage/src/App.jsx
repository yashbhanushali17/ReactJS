import React from 'react'
//local storage is in browser where we can store some of the info and values it will stay in that particular url for ever until u clear it
// session storage is in browser where your data will be stored till ure active in that website .

//this both storage can been seen in inspect option of  webpage in inspect option we can get this both storge in application

// localStorage.clear() -- this is use to clear data of local storage
// sessionStorage.clear()  -- this is use to clear data of session storage
const App = () => {

  // localStorage.setItem('user','harry') // this is use to store some data in local storage here syntax of setitem is we have to give key and value ,like here key will be user and value WILL BE HARRY
  // localStorage.setItem('age','18')

  // localStorage.removeItem('user') -- for remove items
  
  //for get that data from localstorage here we have to give key of the data with getitem
    // const value=localStorage.getItem('user')
    // console.log(value)

  // for store array or object
    // const user={
    //   username:'yash',
    //   age:34,
    //   city:'ahemdabad'
    // }
     // we created a object but when we store it in local storage it will show values as objects
      //coz in local storage we cant store object we can store it as string only
      // so while storing this object in local storage we have to convert yhis object into json.
    // localStorage.setItem('user',JSON.stringify(user))

    //once u write this all codes your action will be done whatever it is set or remove than if u remove this codes data will be there in local storage if u havent remove it

    //now to retrive that object it will be on string so get it again in object form we will convert that into objet by using json.parse
    const user=JSON.parse(localStorage.getItem('user'))
    console.log(user)
    return (
    <div>
      APP
    </div>
  )
}

export default App
