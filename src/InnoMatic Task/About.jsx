import React from 'react';
import './about.css';
import Home from './Home';
import Navbar from './Navbar';

function About() {
    return (<>
        <Navbar />
        <div className="about-section">

            <h1>
                Career Transitions with <span>Innomatics</span>
            </h1>

            <div className="branches-container">

                <div className="branch-card">
                    <img
                        src="src/assets/branch1.png"
                        alt="Hyderabad JNTU"
                    />

                    <h2>Hyderabad – JNTU</h2>

                    <p>
                        205, Fortune Signature, beside Metro Station,
                        Jntu College, Hyderabad, Telangana 500085
                    </p>

                    <button>Get Directions</button>
                </div>


                <div className="branch-card">
                    <img
                        src="src/assets/branch2.png"
                        alt="Dilsukhnagar"
                    />

                    <h2>Hyderabad – Dilsukhnagar</h2>

                    <p>
                        2nd Floor, SaiSayi Apartment,
                        beside Metro, Dilsukhnagar,
                        Hyderabad, Telangana 500060
                    </p>

                    <button>Get Directions</button>
                </div>


                <div className="branch-card">
                    <img
                        src="src/assets/branch3.png"
                        alt="Pune"
                    />

                    <h2>Pune</h2>

                    <p>
                        2nd Floor, Saiyaji Apartment,
                        Paud Road, Kothrud,
                        Pune, Maharashtra 411038
                    </p>

                    <button>Get Directions</button>
                </div>


                <div className="branch-card">
                    <img
                        src="src/assets/branch4.png"
                        alt="Bengaluru"
                    />

                    <h2>Bengaluru</h2>

                    <p>
                        Swetha Arcade, Service Road,
                        100 Feet Ring Road,
                        Bengaluru, Karnataka 560068
                    </p>

                    <button>Get Directions</button>
                </div>

            </div>

        </div>
    </>
    );
}

export default About;