import React, { useEffect, useState } from 'react';
import axios from 'axios'
function AxiosTask() {
    let [data, setData] = useState([]);
    let [index, setIndex] = useState(0);
    useEffect(() => {
        axios.get("https://api.slingacademy.com/v1/sample-data/photos?offset=5&limit=127").then((res) => {
            console.log(res.data.photos);

            setData(res.data.photos)
        })
    }, [])

    let handlePrev = () => {
        index--;
        if (index < 0) {
            index = index.length - 1;
        }
        setIndex(index);
    }
    let handleNext = () => {
        index++;
        if (index >= index.length - 1) {
            index = 0;
        }
        setIndex(index);
    }
    return (
        <>
            <h1>I am Fetch</h1>
            <div className="container" style={{ display: "flex", height: "60%", width: "100%", justifyContent: "space-between", alignItems: "center" }}>
                <button onClick={handlePrev}>⬅️</button>
                <img src={data[index]?.url} width="60%" />
                <button onClick={handleNext}>➡️</button>
            </div>
        </>
    );
}

export default AxiosTask;


// import React, { useEffect, useState } from 'react';
// import axios from 'axios'
// function AxiosTask() {
//     let [data, setData] = useState([]);
//     let [index, setIndex] = useState(0);
//     useEffect(() => {
//         axios.get("https://api.slingacademy.com/v1/sample-data/photos?offset=5&limit=127").then((res) => {
//             console.log(res.data.photos);

//             setData(res.data.photos)
//         })
//     }, [])

//     return (
//         <>
//             <div className="main-container " style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", padding: "10px" }}>
//                 {data.map((cv, i) => {
//                     return <div className="container" style={{ mixWidth: "150px", maxWidth: "250px", border: "2px solid black" }}>
//                         <div className="image">
//                             <img src={data[i]?.url} alt="" height="250px" width="250px" />
//                         </div>
//                         <p>Title: {data[i]?.title}</p>
//                         <p>Description: {data[i]?.description}</p>
//                     </div>
//                 })}
//             </div>
//         </>
//     );
// }

// export default AxiosTask;