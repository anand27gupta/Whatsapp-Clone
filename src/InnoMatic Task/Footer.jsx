import React from 'react';
import './footer.css';

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                {/* Left Section */}

                <div className="footer-left">

                    <img
                        src="https://th.bing.com/th/id/R.d0182547bd83e03cd1e20b8b0cb9a211?rik=WYJ86R1YsEsbxA&riu=http%3a%2f%2finnomatics.in%2fwp-content%2fuploads%2f2023%2f01%2finnomatics-footer-logo.png&ehk=zFziMCCMj1Kc9yDpKC5lG%2b3kCxDYptwa8XD%2fv%2bNimtA%3d&risl=&pid=ImgRaw&r=0"
                        alt="logo"
                        className="footer-logo"
                    />

                    <p>
                        A leading training institute, Innomatics Research Labs offers
                        courses in areas such as NASSCOM Futureskills Prime Certified
                        Data Science, Python, AI, Data Analytics, And Full Stack
                        Development.
                    </p>

                    <div className="social-icons">
                        <i className="fa-brands fa-linkedin"></i>
                        <i className="fa-brands fa-facebook-f"></i>
                        <i className="fa-brands fa-instagram"></i>
                        <i className="fa-brands fa-youtube"></i>
                    </div>

                </div>

                {/* Middle Section */}

                <div className="footer-middle">

                    <h2>Courses</h2>

                    <ul>
                        <li>Advance Data Science with Gen AI</li>
                        <li>Advanced Data Analytics</li>
                        <li>Advanced Generative AI</li>
                        <li>Full Stack Web Development</li>
                        <li>IT Scholars Program</li>
                    </ul>

                </div>

                {/* Right Section */}

                <div className="footer-right">

                    <h2>Contact Details:</h2>

                    <div className="location">
                        <h3>Hyderabad</h3>
                        <p>
                            #205, 2nd Floor, Fortune Signature, Near JNTU Metro
                            Station, Kukatpally, Hyderabad, Telangana 500085
                        </p>
                    </div>

                    <div className="location">
                        <h3>Pune</h3>
                        <p>
                            2nd Floor, Sai Sayaji Apartment, Pune,
                            Maharashtra 411038
                        </p>
                    </div>

                    <div className="location">
                        <h3>Bengaluru</h3>
                        <p>
                            HSR Layout, Bengaluru,
                            Karnataka 560068
                        </p>
                    </div>

                    <div className="location">
                        <h3>Dilsukhnagar</h3>
                        <p>
                            Hyderabad, Telangana 500035
                        </p>
                    </div>

                    <div className="contact">
                        <h3>Phone/Whatsapp:</h3>
                        <p>+91-9951666670</p>
                        <p>+91-9951666671</p>
                    </div>

                    <div className="contact">
                        <h3>For Course:</h3>
                        <p>info@innomatics.in</p>
                    </div>

                </div>

            </div>

        </footer>
    );
}

export default Footer;