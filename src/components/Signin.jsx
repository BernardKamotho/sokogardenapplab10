import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Signin = () => {

  // step 1: declare the hooks
  const[email, setEmail] = useState("")
  const[password, setPassword] = useState("")

  // step 3: declare three additional hooks
  const[loading, setLoading] = useState("")
  const[success, setSuccess] = useState("")
  const[error, setError] = useState("")

  // step 14: create a useNavigate hook that will enable you to redirect users to the home page
  // after a successful login in. 
  const navigate = useNavigate()

  // setp 4: create a function to handle submit action
  const handlesubmit = async(e) =>{
    // step 5: prevent the site from reloading
    e.preventDefault()

    // step 6: update the loading hook with a message
    setLoading("Please wait a while...")

    // step 7: create a try catch block
    try{
      // step 8: create a form data object
      const formdata = new FormData()

      // step 9: append the details into the form data
      formdata.append("email", email)
      formdata.append("password", password)

      // step 10: interact with the axios module
      const response = await axios.post("https://wangui-hsk.alwaysdata.net/api/signin", formdata)

      // step 11: set back the loading hook to empty
      setLoading("")

      // step 12: By use of an if statement, check whether there is a success message given back 
      // as a response from the hosted api. If there is, it means the user has entered corect details
      // and he/she need to be redirected to another page. If there is no message given back, 
      // give a respose to the user meaning the details he entered are incorrect.
      if(response.data.success === "Welcome"){
        // setSuccess("Login Success")
        // below we redirect our users to home page
        navigate("/")
      }
      else{
        setError("Login unsuccessful")
      }

    }
    catch(error){
      // step 13: setloading back to default and update the error hook just incase there is an error
      setLoading("")
      setError("Sorry, something wrong happened. Please try again...")
    }
  }


 return (

 <div className='row justify-content-center mt-4'>

    <div className='col-md-6 p-4 card shadow'>

      <h1>Signin</h1>

      <h4 className="text-info"> {loading} </h4>
      <h4 className="text-success"> {success} </h4>
      <h4 className="text-danger"> {error} </h4>

      <form onSubmit={handlesubmit}>

        {/* step 2. Testing the hooks */}
      <input type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder='Enter your email'
      className='form-control' />

      {/* {email} */}

      <br />
      <br />

      <input type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder='Enter your password'
      className='form-control' />
      <br /><br />

      {password}

      <input type="submit"
       value="Login" className='btn btn-outline-primary' />
      </form>

    </div>

 </div>

 )

}



export default Signin