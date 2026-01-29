import { useState, useEffect } from 'react';
import './Hero.css';

const slides = [
    {
        title: "Welcome to FrontEndonly",
        subtitle: "Creating stunning digital experiences with modern web technologies.",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
        title: "Modern Web Design",
        subtitle: "Responsive, fast, and beautiful interfaces that engage your users.",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
        title: "Performance First",
        subtitle: "Lightweight solutions optimized for speed and efficiency.",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
        title: "Build With React",
        subtitle: "Leveraging the power of React for interactive user experiences.",
        gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    }
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 4500); // Auto-play every 4.5 seconds

        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <section id="home" className="hero">
            <div className="slider-container">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`slide ${index === currentSlide ? 'active' : ''}`}
                        style={{ background: slide.gradient }}
                    >
                        <div className="slide-overlay"></div>
                        <div className="container hero-content">
                            <h1 className="hero-title">{slide.title}</h1>
                            <p className="hero-subtitle">{slide.subtitle}</p>
                            <div className="hero-btns">
                                <button className="btn-primary">Explore Our Work</button>
                                <button className="btn-outline">View Services</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Dots */}
            <div className="slider-dots">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;
