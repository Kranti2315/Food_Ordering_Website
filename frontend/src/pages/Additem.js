import React, { useState } from 'react'
import axios from 'axios'
import Footer from './Footer';

export default function Additem() {
    var [itemid, setItemid] = useState('')
    var [itemname, setItemname] = useState('')
    var [image, setImage] = useState({})
    var [price, setPrice] = useState('')
    var [description, setDescription] = useState('')
    var [serveno, setServeno] = useState('')
    var [type, setType] = useState('')
    function handleSubmit(e) {
        e.preventDefault();
        const fd = new FormData()
        fd.append("file", image)
        fd.append("itemid", itemid)
        fd.append("itemname", itemname)
        fd.append("type", type)
        fd.append("price", price)
        fd.append("description", description)
        fd.append("serveno", serveno)
        axios.post('http://localhost:9000/additem', fd, { headers: { 'Content-Type': 'multipart/form-data' } })

            .then((response) => {
                alert(response.data["message"])
            })
    }
    const styles={
coco:{
    fontSize: '18px',
      fontWeight: '600',
      color: '#333',

}
    }
    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fef7ec', paddingTop: "10px" }}>

            <div className='container'>
                <h1 className='text-center'>Add Items Here</h1>
                <form method='post' onSubmit={handleSubmit} encType='multipart/form-data'>
                    <div className="mb-3">
                        <label htmlFor="img" className="form-label" style={styles.coco}>Image:</label>
                        <input type="file" className="form-control" id="img" aria-describedby="emailHelp"
                            onChange={(e) => setImage(e.target.files[0])} />
                        <div id="emailHelp" className="form-text">Select product image</div>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="no" className="form-label" style={styles.coco}>Item id:</label>
                        <input type="number" className="form-control" id="no" aria-describedby="emailHelp"
                            onChange={(e) => setItemid(e.target.value)} value={itemid} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="nm" className="form-label" style={styles.coco}>Name of item:</label>
                        <input type="text" className="form-control" id="nm" aria-describedby="emailHelp"
                            onChange={(e) => setItemname(e.target.value)} value={itemname} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="typ" className="form-label" style={styles.coco}>Item type:</label>
                        <select className="form-control" id="typ" aria-describedby="emailHelp"
                            onChange={(e) => setType(e.target.value)} value={type} >
                            <option>----Select type----</option>
                            <option>Veg</option>
                            <option>Non-Veg</option>
                            <option>Dessert</option>
                            <option>Drinks</option>
                        </select>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="addr" className="form-label" style={styles.coco}>Price:</label>
                        <input type="number" className="form-control" id="addr" aria-describedby="emailHelp"
                            onChange={(e) => setPrice(e.target.value)} value={price} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="des" className="form-label"style={styles.coco}>Description:</label>
                        <input type="text" className="form-control" id="des" aria-describedby="emailHelp"
                            onChange={(e) => setDescription(e.target.value)} value={description} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="ser" className="form-label"style={styles.coco}>No. of Servings:</label>
                        <input type="number" className="form-control" id="ser" aria-describedby="emailHelp"
                            onChange={(e) => setServeno(e.target.value)} value={serveno} />
                    </div>



                    <button type="submit" className="btn btn-success">Submit</button>
                </form>
            </div>
            <br/><br/>
              <Footer/>
        </div>

    )
}
