import React from 'react'

function Rightcard(props) {
  return (
    <div className='h-full overflow-hidden shrink-0 relative w-80 rounded-4xl'>
      
      <img className='h-full w-full object-cover' src={props.img} alt="" />
      <div className='absolute top-0 left-0 h-full w-full font-semibold  p-6 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
        <p className='text-lg leading-normal text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque !</p>
        <button className='text-white rounded-full bg-blue-700'>{props.tag}</button>
      </div>
    </div>
  )
}

export default Rightcard
