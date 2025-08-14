import React, { useEffect, useState } from 'react'
import './App.css'
import Form from './conponents/Form'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import Card from './conponents/Card'
import { api, myApiKey } from './api/weather'

const App = () => {

const [country , setCountry] = useState("London")

const [dataone , setData] = useState({});

 const dataFromDataBase = async() => {
  try{
  const dataBaseData = await api.get(`/data/2.5/weather?q=${country}&appid=${myApiKey}`);
  setData(dataBaseData);
  }catch{
    console.log("error")
  }

 } 

 useEffect(()=>{
  dataFromDataBase()
 } , [])

  return (
    <div className='d-flex vh-100 justify-content-center align-items-center bg-white'>
      
         <div className='shadow-lg p-4 mb-5 bg-white rounded-3'>
                 <Form/>
         <Card dataone={dataone}/>
         </div>
     
    </div>
  )
}

export default App
