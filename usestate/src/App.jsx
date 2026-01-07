// 1 example

// import React, { useState } from 'react'
// // Definations

// //1:> UseState : usestate basically handles all the states for example there is counter of like there were 0 likes so that is one state but when someone like your post your state will be change like counter will be increase by 1 this is all handle by usestate.
// //2:> UseEffect : handles all side state handle side process and functions while main will be continue
// //3:> UseRef : it will help to select element from website
// //4:> UseContext : manage global context a global elem or contaxt which can accessble by every part of website
// //5:> UseReducer : Manage complex logics
// //6:> UseMemo : help in optimization  for example manage rerendring of elements
// //7:> UseCallback:  its work same with usememo
// const App = () => {
//     const [num,setnum]=useState(0);
//     function increase(){
//       setnum(num+1)
//     }
//      function decrease(){
//       setnum(num-1)
//     }
//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={increase}>increase</button>
//       <button onClick={decrease}>decrease</button>
//     </div>
//   )
// }

// export default App

//2 example

// import React, { use, useState } from 'react'

// const App = () => {
//   const[num,setnum]=useState({user:'harry',age:79})

//   const btnclick =()=>{
//       const newnum ={...num}; // it will copy the array of num into newnum
//       newnum.user="hermonie"
//       newnum.age=20
//       setnum(newnum)// this will set the value of newnum value into num
//     }
//   return (
//     <div>
//       <h1>{num.user},{num.age}</h1>
//       <button onClick={btnclick}>click me</button>
//     </div>
//   )
// }

// export default App

//3 example

// import React, { useState } from "react";

// const App = () => {
//   const [num,setnum]=useState([10,20,30])

//   const btnclick=()=>{
//     const newnum=[...num]
//     newnum.push(40)
//     setnum(newnum)
//   }
//   return (
//     <div>
//       <h1>
//         {num}
//       </h1>
//       <button onClick={btnclick}>click me</button>
//     </div>
//   );
// };

// export default App;


//4 another method  for change in array

import React, { useState } from 'react'

const App = () => {
  const[num,setnum]=useState({user:'harry',age:79})

  const btnclick =()=>{
      setnum(prev=>({...prev,age:20}))

    }
  return (
    <div>
      <h1>{num.user},{num.age}</h1>
      <button onClick={btnclick}>click me</button>
    </div>
  )
}

export default App
