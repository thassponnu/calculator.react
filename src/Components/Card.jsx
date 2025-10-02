import React from 'react'
import './Card.css'
const Card = ({name,place,number}) => {
  return (


    <div className="background">
   <div className='container'>
    <div className="name">
        {name}
    </div>
    
    <div className="place">
        {place}
    </div>
     
    <div className="number">
        {number}
    </div>
    </div>
    </div>






   
)}

export default Card 