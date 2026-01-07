import React from 'react'

const RightCardContent = (props) => {
  return (
         <div className="h-full w-full absolute top-0 p-6 flex flex-col justify-between left-0">
        <h2 className="bg-white h-10 w-10 flex text-xl font-semibold justify-center items-center rounded-full">
          {props.id+1}
        </h2>
        <div>
          <p style={{textShadow:'1px 2px 6px black'}} className=" text-lg font-medium text-shadow-amber-700 text-white mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus velit
            pariatur excepturi cum laborum sequi!
          </p>
          <div className="flex justify-between">
          <button style={{backgroundColor:props.color}} className="font-medium px-6 py-1 rounded-full text-lg text-white ">
           {props.tag}
          </button>
          <button style={{backgroundColor:props.color}} className="font-medium px-2 py-1 rounded-full text-lg text-white ">
            <i className="ri-arrow-right-line"></i>
          </button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent
