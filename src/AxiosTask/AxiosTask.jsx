
import React, { useEffect, useState } from 'react';
import './AxiosTask.css'
import axios from 'axios';
function AxiosTask() {
    let [data, setData] = useState([]);
    let [form, setForm] = useState({
        name: "",
        image: "",
        category: "",
        price: ""
    });

    useEffect(() => {
        fetchData();
    }, [])

    let fetchData = () => {
        axios.get('http://localhost:3000/product').then((res) => {
            console.log(res.data);
            setData(res.data);
        }).catch((err) => {
            console.log(err);
        })
    }

    let handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    let handlePost = () => {
        axios.post("http://localhost:3000/product", form).then((res) => {
            fetchData();
            setForm({ name: "", image: "", category: "", price: "" })
            console.log(res.data);
        }).catch((err) => {
            console.log(err);
        })
    }

    let handleDelete = (id) => {
        axios.delete(`http://localhost:3000/product/${id}`).then((res) => {
            fetchData();
            console.log(res.data)
        }).catch((err) => {
            console.log(err);
        })
    }

    let handleEdit = (id) => {
        axios.put(`http://localhost:3000/product/${id}`, {
            "name": "Camera",
            "price": 120000,
            "category": "Photography",
            "image": "https://th.bing.com/th/id/OIP.KBg1Jd--qwd2wCGlDW-0-AHaEK?w=272&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        }).then((res) => {
            fetchData();
            console.log(res.data);
        }).catch((err) => {
            console.log(err);
        })
    }

    return (<>
        <div className="main-container">
            {data.map((cv) => {

                return <div className="container" key={cv.id}>
                    <img src={cv.image} alt="" height="250px" width="250px" />

                    <p>name:{cv.name}</p>
                    <p>category:{cv.category}</p>
                    <p>price:{cv.price}</p>
                    <button onClick={() => {
                        handleEdit(cv.id)
                    }}>Update Data</button>
                    <button onClick={() => {
                        handleDelete(cv.id);
                    }}>Delete Data</button>
                </div>
            })}
        </div>



        <label htmlFor="">Name</label>
        <input type="text" name="name" onChange={handleChange} value={form.name} />
        <label htmlFor="">Image</label>
        <input type="text" name="image" onChange={handleChange} value={form.image} />
        <label htmlFor="">Category</label>
        <input type="text" name="category" onChange={handleChange} value={form.category} />
        <label htmlFor="">Price</label>
        <input type="text" name="price" onChange={handleChange} value={form.price} />
        <button onClick={handlePost}>Add Product</button>
    </>)
}
export default AxiosTask;