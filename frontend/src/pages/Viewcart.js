import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Footer from './Footer';


export default function Viewcart() {
  var [cartitems, setCartitems] = useState([])
  var sum = 0
  var em = localStorage.getItem("emailid")
  useEffect(() => {
    axios.get("http://localhost:9000/getcart/" + em).then((response) => {
      setCartitems(response.data)

    })
  }, [])
  function confirm() {
  if (cartitems.length === 0) {
    alert("Please select item first.");
    return;
  }

  var ono = parseInt(Math.random() * 100000);
  cartitems.map((it) => {
    axios.post("http://localhost:9000/addorder", {
      emailid: em,
      itemid: it.itemid,
      qty: it.qty,
      amt: it.amt,
      orderno: ono
    });
  });
  alert("Order placed successfully!");
  window.location = "/";
}

  return (
    <div>
          <div style={{ minHeight: '100vh', backgroundColor: '#fef7ec', paddingTop: "10px" }}>

    <div className='container mt-5'>
      <h1 className='text-center mb-4'>Items in Cart</h1>
      <table className='table table-bordered table-striped'>
        <thead className='table-success'>
          <tr>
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
              <td>{it.itemid}</td>
              <td><img src={"http://localhost:9000/" + it.itemimage} width="80" height="80" alt={it.itemname} /></td>
              <td>{it.itemname}</td>
              <td>{it.price}</td>
              <td>{it.qty}</td>
              <td>{it.amt}</td>

            </tr>
          })}
          <tr>
            <td colSpan={5} align='right'>Total Amount</td>
            <td>{cartitems.forEach(it => {
              sum = sum + it.amt
            })}{sum}</td>
          </tr>
        </tbody>
      </table>
      <input type='button' value='Confirm order'  className='btn btn-success' onClick={confirm}></input>
</div>
</div>
<Footer/>
    </div>
  )
}
