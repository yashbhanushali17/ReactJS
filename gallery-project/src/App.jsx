import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userdata, setuserdata] = useState([]);
  const [index,setindex]=useState(1)
  const getdata = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10` // for change page as per button prev and next  we will set page as index variable using backtick (``) which u can see at up of tab and left side of 1 button
    );
    setuserdata(response.data);
  };
  useEffect(function(){ // we use this for get data in front end without any button
    getdata()
  },[index])
  let printdata = <h3 className="text-xs text-gray-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2">Loading...</h3> // if there will be no data this line will be seen
  if (userdata.length > 0) {
    printdata = userdata.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card  elem={elem}/>
        </div>
      );
    });
  }
  return (
    <div className="bg-black overflow-auto text-white p-8 h-screen">
      {/* <button
        onClick={getdata}
        className="bg-green-400 mb-3 active:scale-95 px-10 py-4 rounded"
      >
        Get Data
      </button> */}
      <div className="flex h-[83%] flex-wrap p-2 gap-5">{printdata}</div>
      <div className="flex justify-center  items-center mt-20  gap-6">
        <button style={{opacity:index==1?0.5:1}} onClick={()=>{
                    if(index>1)
          {
            setindex(index-1)
            setuserdata([])
          }

        }} className="bg-amber-300 rounded cursor-pointer active:scale-95 text-black text-xs px-5 py-2">prev</button>
          <h4>Page {index}</h4>
        <button onClick={()=>{
            setuserdata([])
            setindex(index+1)

        }} className="bg-amber-300 rounded cursor-pointer active:scale-95 text-black text-xs px-5 py-2">next</button>
      </div>
    </div>
  );
};

export default App;
