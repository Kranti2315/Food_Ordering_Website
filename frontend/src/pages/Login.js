import React, { useState } from 'react'
import axios from 'axios'
import Footer from './Footer';


export default function Login() {
  var [email, setEmail] = useState('')
  var [password, setPasword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    axios.get('http://localhost:9000/login/' + email + "/" + password).then((response) => {
      if (response.data != null) {
        alert("Login Successful")
        localStorage.setItem('emailid', email)
        window.location = "/"
      }
      else
        alert("Invalid email or password")
    })
  }
   const Block = {
    backgroundColor: '#ffffff',
    height: "auto",
    width: "600px",
    borderRadius: '16px',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.2)',
    padding: '30px',
    marginTop: '30px',
    marginBottom:'40px'
  };
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fef7ec', paddingTop: "10px" }}>

      <div class="container" style={Block}>
        <h2 className='text-center' style={{ color: "#5a2a0c" }}>WELCOME BACK</h2>
        <h6 className='text-center'>Login to your Account</h6>

        <form method='post' onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email ID</label>
            <input type="email" className="form-control" id="email" aria-describedby="emailHelp"
              onChange={(e) => setEmail(e.target.value)} value={email} />
            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
          </div>
          <div className="mb-3">
            <label htmlFor="pass" className="form-label">Password</label>
            <input type="password" className="form-control" id="pass"
              onChange={(e) => setPasword(e.target.value)} value={password} />
          </div>

          <button type="submit" className="btn btn-success w-100 mt-3 py-2">Submit</button>
        </form>
      </div>
      <Footer/>
    </div>

  )
}
