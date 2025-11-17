import React, { useState } from 'react'
import axios from 'axios'
import Footer from './Footer';

export default function Register() {
  var [name, setName] = useState('')
  var [address, setAddress] = useState('')
  var [contact, setContact] = useState('')
  var [email, setEmail] = useState('')
  var [password, setPasword] = useState('')
  var [errors, setErrors] = useState({})

  function handleSubmit(e) {
    e.preventDefault()
    var ane = validate()
    if (Object.keys(ane).length > 0) {
      setErrors(ane)
      alert("Please enter valid details")
    }
    else {
      axios.post('http://localhost:9000/createuser', {
        name: name,
        address: address,
        contact: contact,
        email: email,
        password: password
      }).then((response) => {
        alert(response.data["message"])
        // Clear form fields
        setName('')
        setAddress('')
        setContact('')
        setEmail('')
        setPasword('')
        setErrors({})
      })
    }
  }

  function validate() {
    var er = {}
    if (name.trim() === "") {
      er.name = "Name can not be blank"
    }
    else if (!name.match(/^[a-zA-Z]+$/)) {
      er.name = "Name can contain only alphabets"
    }
    if (address.trim() === "") {
      er.address = "Address can not be blank"
    }
    if (contact.trim() === "") {
      er.contact = "Contact can not be blank"
    }
    else if (!contact.match(/^[6-9][0-9]{9}$/)) {
      er.contact = "Contact can contain only 10 digits"
    }
    if (email.trim() === "") {
      er.email = "email can not be blank"
    }
    if (password.trim() === "") {
      er.password = "password can not be blank"
    }
    else if (!password.match(/^[a-zA-Z0-9!@#$%]{8,15}$/)) {
      er.password = "Invalid Password"
    }
    return er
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
    <div style={{ backgroundColor: "#fef7ec" ,paddingTop:"10px"}}>
      <div className='container' style={Block}>
        <h2 className='text-center'style={{color:"#5a2a0c"}}>Register </h2>
                <h6 className='text-center'>Create your new Account</h6>

        <form method='post' onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="nm" className="form-label">Name:</label>
            <input type="text" className="form-control" id="nm" aria-describedby="emailHelp"
              onChange={(e) => setName(e.target.value)} value={name} />
            {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}
          </div>
          <div className="mb-3">
            <label htmlFor="addr" className="form-label">Address:</label>
            <input type="text" className="form-control" id="addr" aria-describedby="emailHelp"
              onChange={(e) => setAddress(e.target.value)} value={address} />
            {errors.address && <span style={{ color: 'red' }}>{errors.address}</span>}
          </div>
          <div className="mb-3">
            <label htmlFor="con" className="form-label">Contact:</label>
            <input type="number" className="form-control" id="con" aria-describedby="emailHelp"
              onChange={(e) => setContact(e.target.value)} value={contact} />
            {errors.contact && <span style={{ color: 'red' }}>{errors.contact}</span>}
          </div>
          <div className="mb-3">
            <label htmlFor="em" className="form-label">Email:</label>
            <input type="email" className="form-control" id="em" aria-describedby="emailHelp"
              onChange={(e) => setEmail(e.target.value)} value={email} />
            {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
          </div>
          <div className="mb-3">
            <label htmlFor="pw" className="form-label">Password:</label>
            <input type="password" className="form-control" id="pw"
              onChange={(e) => setPasword(e.target.value)} value={password} />
            {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-success w-100 mt-3 py-2" onClick={validate}>Submit</button>
        </form>
      </div>
      <Footer/>
    </div>
  )
}
