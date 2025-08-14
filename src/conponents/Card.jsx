import React, { useEffect, useState } from 'react'



const Card = ({dataone}) => {


if(JSON.stringify(dataone) !== "{}"){
  console.log(dataone.data.name)
    return (
    <div className='d-flex flex-column align-items-center mt-4'>
      <p className='fw-bold'>Aug 14, 01:17pm</p>
      <h1 className=' '>{dataone.data.name} , UK</h1>
      <h2 className='fw-bold'>30°C</h2>
      <p className='fw-bold'>Humidity : 80%</p>
      <p className='fw-bold'>Visibility : 4.9km</p>
    </div>
  )
}else{
  return(
    <h1>Loading...</h1>
  )
}


}

export default Card
