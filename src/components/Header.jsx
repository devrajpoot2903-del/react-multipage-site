import React from 'react'
import { Link } from 'react-router-dom'

const  Header    =  () => {
  return (
    <div className='n' >
        <nav className='nav'  >
         
         
         < Link  to='/h'className='h2s' >
          <h2> 
             Tanukrityan
              </h2> 
            </ Link>
         
         
        
         <div  className='navkadiv'>
         < Link  to='/h' className='h4s' > Home </Link>
         < Link  to='/about' className='h4s' > About </Link>
         < Link  to='/product' className='h4s' >  Prodduct </Link>
         < Link  to='/contact' className='h4s' > Contact </Link>
     </div>

      </nav>
    </div>
  )
}

export default  Header