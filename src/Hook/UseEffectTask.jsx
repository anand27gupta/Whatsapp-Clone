// import React, { useEffect, useState } from 'react';

// function UseEffectTask() {
//     let [count, setCount] = useState(0);

//     useEffect(() => {
//         document.title = `Count : ${count}`
//     }, [count])
//     return (<>
//         <h1>Count:{count}</h1>
//         <button onClick={() => {
//             setCount(count + 1)
//         }}>Increase Count</button>
//     </>)
// }
// export default UseEffectTask;

// import React, { useEffect, useState } from 'react';
// import './UseEffectTaskStyle.css'
// function UseEffectTask() {
//     let [data, setData] = useState([]);

//     useEffect(() => {
//         let prom = fetch("https://jsonplaceholder.typicode.com/users");
//         prom.then((res) => {
//             return res.json();
//         }).then((data) => {
//             setData(data)
//         }).catch((err) => {
//             console.log(err);
//         })
//     }, []);
//     return (<>
//         <h1>JSON Data</h1>
//         {data.map((cv, i) => {
//             return <p key={i} className='para'>Id : {cv.id} <br />
//                 userName: {cv.username} <br />
//                 email: {cv.email} <br />
//                 City: {cv.address.city} <br />
//                 phone:{cv.phone}
//             </p>
//         })}

//     </>)
// }
// export default UseEffectTask;

import React, { useEffect, useState } from 'react';
import './UseEffectTaskStyle.css'
function UseEffectTask() {
    let [product, setProduct] = useState([]);
    useEffect(() => {
        async function handleApi() {

            try {
                let response = await fetch("https://fakestoreapi.com/products/");
                let data = await response.json();
                console.log(data);
                setProduct(data);
            } catch (err) {
                console.log(err)
            };
        }

        handleApi();
    }, [])
    return (<>
        <h1>Product Cards</h1>
        <div className="container">
            {product.map((cv, i) => {
                return <div className='card' key={i}>
                    <div className="image">
                        <img src={cv.image} alt="product-image" />
                    </div>
                    <div className="product-info">
                        <p>Title : {cv.title}</p>
                        <p>Price : {cv.price}</p>
                        <p>Rating :{cv.rating.rate}</p>
                    </div>
                    <button>Buy Now</button>
                </div>
            })}
        </div>
    </>)
}
export default UseEffectTask;