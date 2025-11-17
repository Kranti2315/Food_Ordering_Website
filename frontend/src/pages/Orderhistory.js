import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Footer from './Footer';


export default function Orderhistory() {
  var [cartitems, setCartitems] = useState([])
  var sum = 0
  var em = localStorage.getItem("emailid")
  useEffect(() => {
    axios.get("http://localhost:9000/getorder/" + em).then((response) => {
      setCartitems(response.data)

    })
  }, [])
  
  return (
    <div>
   <div style={{ minHeight: '100vh', backgroundColor: '#fef7ec', paddingTop: "10px" }}>
    <div className='container mt-5'>
      <h1 className='text-center mb-4'>Your Orders</h1>
      <table className='table table-bordered table-striped'>
        <thead className='table-success'>
          <tr>
             <th>Order no</th>
            <th>Item id</th>
            <th>Item image</th>
            <th>Item name</th>
            <th>Item price</th>
            <th>Quantity</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody className='table-light'>
          {cartitems.map((it, index) => {
            return <tr key={index}>
                <td>{it.orderno}</td> 
              <td>{it.itemid}</td>
              <td><img src={"http://localhost:9000/" + it.itemimage} width="80" height="80" alt={it.itemname} /></td>
              <td>{it.itemname}</td>
              <td>{it.price}</td>
              <td>{it.qty}</td>
              <td>{it.amt}</td>

            </tr>
          })}
          <tr>
            <td colSpan={6} align='right'>Total Amount</td>
            <td>{cartitems.forEach(it => {
              sum = sum + it.amt
            })}{sum}</td>
          </tr>
        </tbody>
      </table>
    </div>
  
    </div>
      <Footer/>
      </div>
  )
}

