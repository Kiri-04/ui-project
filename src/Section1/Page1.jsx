import React from 'react'
import Leftcont from './Leftcont'
import Rightcont from './Rightcont'

function Page1(props) {
  return (
    <div className='pb-16 py-6 flex gap-10 items-center h-[90vh]  px-18'>
        <Leftcont/>
        <Rightcont users={props.users}/>
      
    </div>
  )
}

export default Page1
