import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const[Message,setMessage]=useState("")
    const navigate=useNavigate();
    const api=process.env.REACT_APP_URL
      console.log(api)
    const handleSubmit=(e)=>{
      e.preventDefault();
      const login={email,password}
    console.log(login)
    axios.post(`${api}login/`,login)
    .then((response)=>{
      const msg=response.data.Message
      if(msg==="Login Successfully"){
        navigate('/home',{state:{email}})

      }else{
        setMessage(response.data.Message)
      }
      
      
        setMessage(response.data.Message)
    })
    .catch((error)=>{
        setMessage(error.message)
    })
}
  return (
    <div>
        <center>
            <h1> LOGIN PAGE </h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor='email'>Email:</label>
            <input type='text'placeholder='Enter your email' id='email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <br></br>
            <label htmlFor='password'>Password:</label>
            <input type='text'placeholder='Enter your password' id='password' value={password}onChange={(e)=>setPassword(e.target.value)} required/>
            <br></br>
            <button>LOGIN</button>
            {Message && <p>{Message}</p>}
        </form>
        
        </center>
    </div>
  )
}

export default Login