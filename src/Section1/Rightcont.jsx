import React from 'react'
import Rightcard from './Rightcard'

function Rightcont(props) {
  return (
    <div id='right' className='h-full flex flex-nowrap gap-10 overflow-auto rounded-4xl w-3/4 p-4 '>
      {props.users.map(function(elem,idx){
        return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
      })}
    </div>
  )
}

export default Rightcont
