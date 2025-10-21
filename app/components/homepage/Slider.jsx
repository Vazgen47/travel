'use client'

import './Slider.css';
import { useState, useEffect } from 'react';

export default function Slider({ data }) {
    const [currentSlide, setCurrentSlide] = useState(0);

    const next = () => {
        if (currentSlide === data.length - 1) {
            setCurrentSlide(0)
        } else {
            setCurrentSlide(prev => prev + 1)
        }
    }
    const prev = () => {
        if (currentSlide === 0) {
            setCurrentSlide(data.length - 1)
        } else {
            setCurrentSlide(prev => prev - 1)

        }
    }
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide(prev => (prev === data.length - 1 ? 0 : prev + 1))
        }, 5000)

        return () => clearInterval(interval)
    }, [data.length])

    return (
        <div className="Slider">
            {
                data.map((elem, index) => (
                    <div
                        key={elem.id}
                        className={`slide ${currentSlide === index ? 'active' : ''}`}

                        style={{ backgroundImage: `url(${elem.image})` }}>
                        <h1>{elem.title}</h1>
                        <p>{elem.descr}</p>
                    </div>
                ))
            }
            <div className="arrow-btns">
                <img
                    onClick={prev}
                    src="./slider/arrow-left.svg"
                    alt="arrow-left" />
                <img
                    onClick={next}

                    src="./slider/arrow-right.svg"
                    alt="arrow-right"
                />

            </div>

            <div className="controls">
                {
                    data.map((elem, index) => (
                        <span
                            key={elem.id}
                            onClick={() => setCurrentSlide(index)}
                            className={currentSlide === index ? 'active' : ''}
                        />

                    ))
                }
            </div>
        </div>
    )
}
