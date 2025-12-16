import React from 'react'
import Section1 from './Section1/section1'
import Section2 from './Section2/section2'

function App() {
  const users=[
    {img:'https://plus.unsplash.com/premium_photo-1661722205238-f93e45a22c88?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Satisfied'
    },
     {img:'https://plus.unsplash.com/premium_photo-1661609457991-aaa4a2d27296?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Underbanked'
    },
     {img:'https://plus.unsplash.com/premium_photo-1661574727340-837b56dec3ab?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Under served'
    },
     {img:'https://images.unsplash.com/photo-1746207067670-aaa786db226e?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Service'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App




