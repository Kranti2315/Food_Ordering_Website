import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Vieworder() {
  var [ordernos, setOrdernos] = useState([])
  var [items, setItems] = useState([])
  var [email, setEmail] = useState("") 

  useEffect(() => {
    axios.get("http://localhost:9000/getono").then((response) => {
      setOrdernos(response.data)
    })
  }, [])

  function showdetails(ono) {
    axios.get("http://localhost:9000/getorderdetails/" + ono).then(respo => {
      setEmail(respo.data.email)
      setItems(respo.data.items)
    })
  }

  var sum = 0
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fef7ec', paddingTop: "10px" }}>
      <h2> Order Id </h2>
      {ordernos.map((ono, index) => {
        return <div key={index} style={{ padding: '20px' }}>
          <a href='#' onClick={() => { showdetails(ono) }}>{ono}</a>
        </div>
      })}

      <h3 className='text-center mb-4 '>Item Details</h3>
      <table className='table table-bordered table-striped'>
        <thead className='table-success'>
          <tr>
            <th>Email id</th>
            <th>Item id</th>
            <th>Item image</th>
            <th>Item name</th>
            <th>Item price</th>
            <th>Quantity</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody className='table-light'>
          {items.map((it, index) => {
            sum += it.amt
            return <tr key={index}>
              <td>{email}</td>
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
            <td>{sum}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
