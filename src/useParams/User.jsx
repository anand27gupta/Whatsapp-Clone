import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function User() {

    let p = useParams();

    let [data, setData] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:4003/users')
            .then((res) => {
                console.log(res.data);
                setData(res.data);
            })
            .catch((err) => {
                console.log(err);
            })
    }, []);

    let myPerson = data.find((u) => u.id == p.id);

    if (!myPerson) {
        return <h1>Loading...</h1>;
    }

    return (
        <>
            <h1>User : {myPerson.id}</h1>
            <h3>Name : {myPerson.name}</h3>
            <h3>Age : {myPerson.age}</h3>
            <h3>Job : {myPerson.job}</h3>
        </>
    )
}

export default User;