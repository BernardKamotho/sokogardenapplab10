import axios from 'axios'
import React, { useState } from 'react'

const Signup = () => {

  // Below are our hooks that enables us to store the state of our application
  const[username, setUsername] = useState("")
  const[email, setEmail] = useState("")
  const[password, setPassword] = useState("")
  const[phone, setPhone] = useState("")

  // Three additional hooks
  const[loading, setLoading] = useState("")
  const[error, setError] = useState("")
  const[success, setSuccess] = useState("")

  // Below is our function
  const handlesubmit = async(e) =>{
    // prevent defaults - it means you are preventing the browser from reloading when a 
    // user sumbmits details for registration
    e.preventDefault()

    // step 6. update loading hook
    setLoading("Registraion in progress...")

    // step 7: try catch block
    try{
      //step 8: create a form data object
      const formData = new FormData()

      // step 9: append
      formData.append("username", username)
      formData.append("email", email)
      formData.append("password", password)
      formData.append("phone", phone)

      // step 10: axios
      const response = await axios.post("https://kbenkamotho.alwaysdata.net/api/signup", formData)

      // step 11
      setLoading("")
      setSuccess("User registered successfully.")

      // step 12
      setUsername("")
      setEmail("")
      setPassword("")
      setPhone("")

    }
    catch(error){

      // step 13
      setLoading("")
      setError("Sorry, something happened. Please try again...")
    }

  }

  // console.log(username)

  return (
    <div className='row justify-content-center mt-4'>

        <div className='col-md-6  p-4 card shadow'>
        <h1>Sign Up</h1>

        <form onSubmit={handlesubmit}>

          <h4 className="text-info"> {loading} </h4>
          <h4 className="text-success"> {success} </h4>
          <h4 className="text-danger"> {error} </h4>

          <input type="text"
           placeholder='Enter your username'
           value={username}
           onChange={(e) => setUsername(e.target.value)}
          className='form-control'/>

        {/* {username} */}

          <br />
          <br />
          <input type="email"
           placeholder='Enter your email'
           value={email}
           onChange={(e) => setEmail(e.target.value)}
          className='form-control' />

          {email}

          <br /><br />

          <input type="password"
           placeholder='Enter your password'
           value={password}
           onChange={(e) => setPassword(e.target.value)}
          className='form-control'/>

          <br /><br />

          <input type="phone"
           placeholder='Enter your phone'
           value={phone}
           onChange={(e) => setPhone(e.target.value)}
          className='form-control' /> <br /> <br />

        
        <input type="submit" value="Signup" className='btn btn-outline-primary' />

        </form>
      </div>
    </div>
  )
}

export default Signup
