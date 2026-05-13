import React from 'react';
import Home from './Home';
import { Outlet, Link } from 'react-router-dom';
import Navbar from './Navbar';

function Courses() {
    const courses = [
        {
            title: "Python Developer",
            description: "Learn Python, Django, Flask, APIs, Data Science, and Backend Development.",
            path: "python",
            color: "#3776AB"
        },
        {
            title: "MERN Stack",
            description: "Master MongoDB, Express.js, React.js, and Node.js for Full Stack Development.",
            path: "mern",
            color: "#3FA037"
        },
        {
            title: "Java Developer",
            description: "Build Java applications using Core Java, Spring Boot, JDBC, and Hibernate.",
            path: "java",
            color: "#f89820"
        }
    ];

    return (
        <>
            <Navbar />
            <div style={styles.container}>
                <h1 style={styles.heading}>Course Page</h1>

                <div style={styles.cardContainer}>
                    {courses.map((course, index) => (
                        <div
                            key={index}
                            style={{
                                ...styles.card,
                                borderTop: `5px solid ${course.color}`
                            }}
                        >
                            <h2>{course.title}</h2>
                            <p>{course.description}</p>

                            <Link to={course.path}>
                                <button
                                    style={{
                                        ...styles.button,
                                        backgroundColor: course.color
                                    }}
                                >
                                    Explore Course
                                </button>
                            </Link>
                        </div>
                    ))}
                </div>

                <div style={styles.outletContainer}>
                    <Outlet />
                </div>
            </div>
        </>
    );
}

const styles = {
    container: {
        padding: "40px",
        background: "#f4f4f4",
        minHeight: "100vh",
        fontFamily: "Arial"
    },

    heading: {
        textAlign: "center",
        marginBottom: "40px",
        color: "#222"
    },

    cardContainer: {
        display: "flex",
        gap: "25px",
        justifyContent: "center",
        flexWrap: "wrap"
    },

    card: {
        width: "300px",
        background: "#fff",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        transition: "0.3s"
    },

    button: {
        marginTop: "15px",
        padding: "10px 20px",
        border: "none",
        borderRadius: "6px",
        color: "#fff",
        cursor: "pointer",
        fontSize: "16px"
    },

    outletContainer: {
        marginTop: "50px"
    }
};

export default Courses;