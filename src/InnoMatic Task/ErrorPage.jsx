import React from 'react';
import { Link } from 'react-router-dom';

function ErrorPage() {
    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.errorCode}>404</h1>

                <h2 style={styles.title}>Page Not Found</h2>

                <p style={styles.description}>
                    Sorry, the page you are looking for does not exist
                    or has been moved.
                </p>

                <img
                    src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png"
                    alt="404 Error"
                    style={styles.image}
                />

                <Link to="/">
                    <button style={styles.button}>
                        Go Back Home
                    </button>
                </Link>
            </div>
        </div>
    );
}

const styles = {
    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #141e30, #243b55)",
        fontFamily: "Arial, sans-serif",
        padding: "20px"
    },

    card: {
        background: "#fff",
        padding: "40px",
        borderRadius: "20px",
        textAlign: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        maxWidth: "500px",
        width: "100%"
    },

    errorCode: {
        fontSize: "100px",
        color: "#ff4d4f",
        margin: "0"
    },

    title: {
        fontSize: "32px",
        color: "#222",
        marginBottom: "10px"
    },

    description: {
        fontSize: "18px",
        color: "#555",
        marginBottom: "25px",
        lineHeight: "1.6"
    },

    image: {
        width: "180px",
        marginBottom: "25px"
    },

    button: {
        padding: "12px 28px",
        background: "#243b55",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        fontSize: "16px",
        cursor: "pointer",
        transition: "0.3s"
    }
};

export default ErrorPage;