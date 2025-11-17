import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ItemDetails() {
    var params = useParams();
    var [sellitem, setSellitem] = useState({})
    var iid = params.id;
    var [amt, setAmt] = useState(0)
    var [qty, setQty] = useState(0)
    useEffect(() => {
        axios.get("http://localhost:9000/searchitem/" + iid).then((response) => {
            setSellitem(response.data)
        })
    }, [iid])
    function addtocart() {
        axios.post("http://localhost:9000/addcart", {
            emailid: localStorage.getItem("emailid"),
            itemid: iid,
            qty: qty,
            amt: amt,
        }).then((response) => {
            alert(response.data["message"])
        })

    }
    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fef7ec', paddingTop: "10px" }}>

            <div className='container'>
                <div className='row justify-content-center'>
                    <h4 className='text-center'>Item details for Item ID {iid}</h4>
                    <div className="card mb-3" style={{ maxWidth: 1000, maxHeight: "100%" }}>
                        <div className="row g-0">
                            <div className="col-md-4">
                                <img src={"http://localhost:9000/" + (sellitem?.itemimage || '')} style={{minHeight: '50vh'}}className="img-fluid rounded-start" alt="..." />

                            </div>
                            <div className="col-md-8">
                                <div className="card-body">
                                    <h5 className="card-title">{sellitem?.itemname || ''}</h5>
                                    <p className="card-text">{sellitem?.description || ''}</p>
                                    <h3>Price:&#8377; {sellitem?.price || ''}</h3>
                                    <h3>Serve No.:{sellitem?.serveno || ''}</h3>
                                    Quantity:  <input min="0" type='number' onChange={(e) => { setQty(e.target.value); setAmt(e.target.value * sellitem.price) }}></input><br />
                                    Amount:  &#8377; {amt}<br />
                                    {qty != 0 && <a href='#' onClick={() => { addtocart() }} className='btn btn-success col-md-8'>Add to Cart</a>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
