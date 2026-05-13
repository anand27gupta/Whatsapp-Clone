import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';

function Navbar() {
    return (
        <nav>
            <div className="logo">
                <img
                    src="https://th.bing.com/th/id/R.d0182547bd83e03cd1e20b8b0cb9a211?rik=WYJ86R1YsEsbxA&riu=http%3a%2f%2finnomatics.in%2fwp-content%2fuploads%2f2023%2f01%2finnomatics-footer-logo.png&ehk=zFziMCCMj1Kc9yDpKC5lG%2b3kCxDYptwa8XD%2fv%2bNimtA%3d&risl=&pid=ImgRaw&r=0"
                    alt=""
                />
            </div>

            <div className="nav-links">
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/courses">Courses</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;