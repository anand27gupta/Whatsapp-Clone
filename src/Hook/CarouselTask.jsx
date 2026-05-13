// import React, { useState, useEffect } from 'react';

// function CarouselTask() {
//     let [movie, setMovie] = useState([]);
//     let [index, setIndex] = useState(0);
//     useEffect(() => {
//         fetch('https://imdb.iamidiotareyoutoo.com/search?q=Spiderman').then((res) => {
//             return res.json();
//         }).then((data) => {
//             // console.log(data);
//             let arr = data.description.map((cv) => {
//                 return cv["#IMG_POSTER"];
//             })
//             console.log(arr);
//             setMovie(arr);
//         }).catch((err) => {
//             console.log(err);
//         })
//     }, []);


//     let handleNext = () => {
//         index++;
//         if (index >= movie.length - 1) {
//             index = 0;
//         }
//         setIndex(index);
//     }

//     let handlePrev = () => {
//         index--;
//         if (index < 0) {
//             index = movie.length - 1;
//         }
//         setIndex(index);
//     }

//     return (
//         <>
//             <h1> Carousel Task</h1>
//             <div className="image-container" style={{ height: "30vh", width: "30vw", display: "flex" }}>
//                 <button onClick={handlePrev}>Prev</button>
//                 <img src={movie[index]} alt="movie" style={{ height: "100%", width: "100%" }} />
//                 <button onClick={handleNext}>Next</button>
//             </div >
//         </>
//     )
// }
// export default CarouselTask












// import React, { useState, useEffect } from 'react';
// import CardsEx from './CardsEx';
// function CarouselTask() {
//     let [product, setProduct] = useState([]);
//     useEffect(() => {
//         fetch('https://fakestoreapi.com/products/').then((res) => { return res.json() }).then((data) => {
//             // console.log(data);
//             let arr = data.map((cv) => { return cv });
//             console.log(arr);
//             setProduct(arr);

//         }).catch((err) => {
//             console.log(err);
//         })
//     }, []);
//     if (product.length == 0) {
//         return <h1>Loading Data..</h1>
//     }

//     return (
//         <>
//             <h1 style={{ textAlign: "center" }}>Product Card</h1>
//             <div className="container" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", backgroundColor: "black", color: "white", gap: "10px" }}>
//                 {product.map((cv, i) => {
//                     return <CardsEx img={cv.image} title={cv.title} category={cv.category} price={cv.price} />
//                 })}
//             </div>
//         </>
//     )
// }
// export default CarouselTask;











import React, { useState, useEffect } from 'react';
import CardsEx from './CardsEx';
function CarouselTask() {
    let [product, setProduct] = useState([]);
    useEffect(() => {
        fetch('https://fakestoreapi.com/products/').then((res) => { return res.json() }).then((data) => {
            // console.log(data);
            let arr = data.map((cv) => { return cv.image });
            console.log(arr);
            setProduct(arr);

        }).catch((err) => {
            console.log(err);
        })
    }, []);

    return (
        <>
            <CardsEx img={product} />
        </>
    )
}
export default CarouselTask;