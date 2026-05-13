import React from 'react';

function PythonDeveloper() {

    const courseModules = [
        "Python Introduction",
        "Python Basics",
        "Control Statements",
        "Python Collections",
        "Functions",
        "Object Oriented Programming",
        "File Handling",
        "Exception Handling",
        "Database with Python",
        "Web Development",
        "Data Science",
        "Final Projects"
    ];

    return (
        <div style={styles.container}>

            <h1 style={styles.heading}>Python Full Course</h1>

            <p style={styles.text}>
                Learn Python from beginner to advanced level.
            </p>

            <div style={styles.cardContainer}>
                {courseModules.map((course, index) => (
                    <div key={index} style={styles.card}>
                        <h3>{course}</h3>
                    </div>
                ))}
            </div>

            <button style={styles.button}>
                Start Learning
            </button>

        </div>
    );
}

const styles = {

    container: {
        padding: "40px",
        textAlign: "center",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
        fontFamily: "Arial"
    },

    heading: {
        color: "#3776AB",
        marginBottom: "10px"
    },

    text: {
        color: "#555",
        marginBottom: "30px"
    },

    cardContainer: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px"
    },

    card: {
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },

    button: {
        marginTop: "30px",
        padding: "12px 25px",
        backgroundColor: "#3776AB",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    }
};

export default PythonDeveloper;