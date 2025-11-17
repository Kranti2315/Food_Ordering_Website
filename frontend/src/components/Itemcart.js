import React from 'react'

export default function Itemcart(props) {
    var em = localStorage.getItem("emailid")
    function showDetails(iid){
        window.location="/itemdetails/" +iid
    }
    return (
        <div className="card p-3 mb-5 bg-black text-white"style={{width:'18rem'}}>
            <img src={"http://localhost:9000/" + props.image} className="card-img-top" alt="..." style={{height:"12rem"}} />
            <div className="card-body">
                <h5 className="card-title">{props.itemname}</h5>
                <p className="card-text">
                    {props.description}
                    <br /><br />
                    Price:{props.price}<br/>
                    Serve no.: {props.serveno}
                </p>
                {em != null && <a href="#" onClick={() => { showDetails(props.itemid) }} className="btn btn-primary">Add to cart</a>}
            </div>
        </div>
    )
}
