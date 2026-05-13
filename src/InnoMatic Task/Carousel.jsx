import React, { useState } from 'react';
import './home.css';

import banner1 from '../assets/banner1.png';
import banner2 from '../assets/banner2.png';
import banner3 from '../assets/banner3.png';

function Carousel() {

    const banners = [banner1, banner2, banner3];

    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % banners.length);
    };

    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? banners.length - 1 : prev - 1
        );
    };

    return (
        <div
            className="carousel"
            style={{
                backgroundImage: `url(${banners[current]})`
            }}
        >

            <button className="prev" onClick={prevSlide}>
                ❮
            </button>

            <button className="next" onClick={nextSlide}>
                ❯
            </button>

        </div>
    );
}

export default Carousel;