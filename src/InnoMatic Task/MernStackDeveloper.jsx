import React from 'react';

function MernStackDeveloper() {
    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>MERN Stack Developer</h1>

            <p style={styles.text}>
                Learn Full Stack Web Development using:
            </p>

            <div style={styles.cardContainer}>
                <div style={styles.card}>
                    <h2>MongoDB</h2>
                    <p>Database for storing data.</p>
                </div>

                <div style={styles.card}>
                    <h2>Express.js</h2>
                    <p>Backend framework for Node.js.</p>
                </div>

                <div style={styles.card}>
                    <h2>React.js</h2>
                    <p>Frontend library for UI design.</p>
                </div>

                <div style={styles.card}>
                    <h2>Node.js</h2>
                    <p>Server-side JavaScript runtime.</p>
                </div>
            </div>

            <button style={styles.button}>
                Start Course
            </button>
        </div>
    );
}

const styles = {
    container: {
        textAlign: "center",
        padding: "40px",
        fontFamily: "Arial",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh"
    },

    heading: {
        color: "#222",
        marginBottom: "10px"
    },

    text: {
        fontSize: "18px",
        color: "#555",
        marginBottom: "30px"
    },

    cardContainer: {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap"
    },

    card: {
        background: "#fff",
        padding: "20px",
        width: "220px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },

    button: {
        marginTop: "30px",
        padding: "12px 25px",
        backgroundColor: "#222",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    }
};

export default MernStackDeveloper;