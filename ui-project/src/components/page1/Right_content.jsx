import React from 'react'
import Rightcard from './Rightcard'

const Right_content = (props) => {
  return (
    //for remove scrollbar in that cards we give id to this card div and will give animation in index.css
    <div id="right" className='h-full overflow-x-auto flex flex-nowrap gap-10 p-5 w-5/7'>
        {props.users.map(function(elem,idx){
          return  <Rightcard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag}/>
        })}
    </div>
  )
}

export default Right_content
