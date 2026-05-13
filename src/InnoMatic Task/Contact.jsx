import React from 'react';
import Home from './Home';
import Navbar from './Navbar';
function Contact() {
    return (<>
        <Navbar />
        <div style={styles.container}>
            <h1 style={styles.heading}>Contact Details</h1>

            <div style={styles.card}>
                <h2>📍 Hyderabad</h2>
                <p>
                    #205, 2nd Floor, Fortune Signature, Near JNTU Metro Station,
                    Kukatpally, Hyderabad, Telangana 500085
                </p>
            </div>

            <div style={styles.card}>
                <h2>📍 Pune</h2>
                <p>
                    2nd Floor, Sai Sayaji Apartment, beside VANAZ Metro,
                    Kothrud, Pune, Maharashtra 411038
                </p>
            </div>

            <div style={styles.card}>
                <h2>📍 Bengaluru</h2>
                <p>
                    Swetha Arcade, HSR Layout, Bengaluru,
                    Karnataka 560068
                </p>
            </div>

            <div style={styles.card}>
                <h2>📍 Dilsukhnagar</h2>
                <p>
                    2nd Floor, Innomatics Research Labs,
                    Hyderabad, Telangana 500035
                </p>
            </div>

            <div style={styles.contactBox}>
                <h2>📞 Phone / WhatsApp</h2>
                <p>+91-9951666670</p>
                <p>+91-9951666671</p>
                <p>+91-9951666672</p>
                <p>+91-9951666674</p>
            </div>

            <div style={styles.contactBox}>
                <h2>📧 Email</h2>
                <p>info@innomatics.in</p>
            </div>
        </div>
    </>
    );
}

const styles = {
    container: {
        backgroundColor: "#000",
        color: "#fff",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial"
    },

    heading: {
        color: "#ff3b3b",
        marginBottom: "30px",
        textAlign: "center"
    },

    card: {
        backgroundColor: "#111",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 2px 8px rgba(255,255,255,0.1)"
    },

    contactBox: {
        backgroundColor: "#111",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px"
    }
};

export default Contact;