// import React from 'react';
// import './CardsTaskEx.css'
// function CardsEx(props) {
//     return (<>
//         <div className="product-card">
//             <div className="image">
//                 <img src={props.img} alt="product" height="100px" width="100px" />
//             </div>
//             <div className="product-detail">
//                 <p>{props.title}</p>
//                 <p>{props.category}</p>
//                 <p>{props.price} $</p>
//             </div>
//         </div>
//     </>)
// }

// export default CardsEx

import React, { useState } from 'react';
import './CardsTaskEx.css'
function CardsEx(props) {
    let [index, setIndex] = useState(0);

    let handleNext = () => {
        index++;
        if (index >= props.img.length - 1) {
            index = 0;
        }
        setIndex(index);
    }

    let handlePrev = () => {
        index--;
        if (index <= 0) {
            index = props.img.length - 1;
        }
        setIndex(index)
    }

    return (<>
        <div className="main-container">
            <div className='container'>
                <div className="image">
                    <img key={index} src={props.img[index]} alt={`product${index}`} height="300px" width="300px" />
                </div>
                <div className="button">
                    <button onClick={handlePrev}>Prev</button>
                    <button onClick={handleNext}>Next</button>
                </div>
            </div>
        </div>
    </>)
}
export default CardsEx;