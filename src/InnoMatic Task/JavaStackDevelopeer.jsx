import React from 'react';

function JavaStackDevelopeer() {

    const javaCourses = [
        "Core Java",
        "Advanced Java",
        "JDBC",
        "Servlets",
        "JSP",
        "Spring Framework",
        "Spring Boot",
        "Hibernate",
        "REST API",
        "MySQL Database",
        "Projects",
        "Interview Preparation"
    ];

    return (
        <div style={styles.container}>

            <h1 style={styles.heading}>Java Developer Course</h1>

            <p style={styles.text}>
                Learn Java Full Stack Development from beginner to advanced level.
            </p>

            <div style={styles.cardContainer}>
                {javaCourses.map((course, index) => (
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
        color: "#f89820",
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
        backgroundColor: "#f89820",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    }
};

export default JavaStackDevelopeer;