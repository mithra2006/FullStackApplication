import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {

  const[firstname,setFirstname]=useState("")
  const[lastname,setLastname]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[confirmpassword,setConfirmpassword]=useState("")
  const[registernumber,setRegisternumber]=useState("")
  const[phonenumber,setPhoneNumber]=useState("")
  const[address,setAddress]=useState("")
  const[Message,setMessage]=useState("")
  const api=process.env.REACT_APP_URL
  console.log(api)
  const navigate=useNavigate();
const handleSubmit=(e)=>{
  e.preventDefault();
  const Data={
    firstname,lastname,email,password,confirmpassword,registernumber,phonenumber,address
}
console.log(Data)
axios.post(`${api}data/`,Data)
.then((response)=>{
  setMessage(response.data.Message)
})
.catch((error)=>{
  setMessage(error.Message)
})
}
const handleLogin=()=>{
  navigate(('/log'))

}
  return (
    <div>
        <center>
            <h1>Welcome to the register page</h1>
        
        <form onSubmit={handleSubmit}>
            <label htmlFor='firstname'>Firstname:</label>
            <input type='text'placeholder='Enter your firstname' id='firstname' value={firstname} onChange={(e)=>setFirstname(e.target.value)} required/>
            <br></br>
            <label htmlFor='lastname'>Lastname:</label>
            <input type='text'placeholder='Enter your lastname' id='lastname' value={lastname} onChange={(e)=>setLastname(e.target.value)} required/>
            <br></br>
            <label htmlFor='email'>Email:</label>
            <input type='text'placeholder='Enter your email' id='email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <br></br>
            <label htmlFor='password'>Password:</label>
            <input type='text'placeholder='Enter your password' id='password' value={password}onChange={(e)=>setPassword(e.target.value)} required/>
            <br></br>
            <label htmlFor='confirmpassword'>Confirmpassword:</label>
            <input type='text'placeholder='Enter your confirmpassword' id='confirmpassword' value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)} required/>
            <br></br>
            <label htmlFor='registernumber'>Registernumber:</label>
            <input type='text'placeholder='Enter your registernumber' id='registernumber' value={registernumber} onChange={(e)=>setRegisternumber(e.target.value)} required/>
            <br></br>
            <label htmlFor='phonenumber'>Phonenumber:</label>
            <input type='text'placeholder='Enter your phonenumber' id='phonenumber' value={phonenumber} onChange={(e)=>setPhoneNumber(e.target.value)} required/>
            <br></br>
            <label htmlFor='address'>Address:</label>
            <input type='text'placeholder='Enter your address' id='address' value={address} onChange={(e)=>setAddress(e.target.value)} required/>
            <br></br>
            <button >Register</button>
            {Message && <p>{Message}</p>}
        </form> 
        <button onClick={handleLogin}>Login</button>
        </center>
    </div>
  )
}

export default Register
