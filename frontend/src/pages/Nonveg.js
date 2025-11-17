import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Itemcart from '../components/Itemcart'
import Footer from './Footer';


export default function Nonveg() {
    var [item, setItem] = useState([])
    useEffect(() => {
        axios.get("http://localhost:9000/getitem/Non-Veg").then((response) => {
            setItem(response.data)
            console.log(response.data)
        })
    }, [])
    return (
        <>
         <div style={{
          backgroundImage: 'url("bn8.jpg")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          minHeight: '100vh',
          paddingBottom: '40px',
        }}>
            <h1 className='text-center'style={{color:"white"}}>Non-veg Menu</h1>
            <br/><br/>
            <div className='row justify-content-around'>
                {item.map((it, index) => {
                    return <Itemcart itemid={it.itemid} image={it.itemimage} itemname={it.itemname} description={it.description} price={it.price} serveno={it.serveno} />
                })}
           </div>
            </div>
            <Footer/>
        </>
    )
}