 
import Carousel from "react-bootstrap/Carousel";
import { useNavigate } from "react-router-dom";

import "./Home.css";

import FeaturedProducts from "../../components/FeaturedProducts/FeaturedProducts";
import Categories from "../../components/Categories/Categories";
import FlashSale from "../../components/FlashSale/FlashSale";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import Testimonials from "../../components/Testimonials/Testimonials";

function Home() {
  const navigate = useNavigate();

  const heroSlides = [
    {
      id: 1,
      video: "/videos/coverVideo.mp4",
      eyebrow: "THE NEW SEASON IS HERE",
      title: "STYLE THAT DEFINES YOU.",
      description:
        "Discover premium fashion and elevate your everyday style with collections made to stand out.",
      primaryButton: "Explore Collection",
      primaryPath: "/products",
      secondaryButton: "Sign In",
      secondaryPath: "/login",
      number: "01",
    },
    {
      id: 2,
      video: "/videos/covervideo2.mp4",
      eyebrow: "NEXT LEVEL TECHNOLOGY",
      title: "UPGRADE YOUR WORLD.",
      description:
        "Explore innovative technology and discover smarter ways to experience everyday life.",
      primaryButton: "Explore Electronics",
      primaryPath: "/products",
      secondaryButton: "Sign In",
      secondaryPath: "/login",
      number: "02",
    },
    {
      id: 3,
      video: "/videos/covervideo3.mp4",
      eyebrow: "MADE FOR EVERY MOVE",
      title: "STEP INTO GREATNESS.",
      description:
        "Find your perfect pair with premium footwear designed for comfort, confidence and style.",
      primaryButton: "Discover Shoes",
      primaryPath: "/products",
      secondaryButton: "Sign In",
      secondaryPath: "/login",
      number: "03",
    },
  ];

  return (
    <div className="hero-wrapper">

      {/* PREMIUM HERO CAROUSEL */}

      <Carousel
        fade
        interval={4000}
        controls={false}
        indicators={true}
        pause={false}
        touch
      >
        {heroSlides.map((slide) => (
          <Carousel.Item key={slide.id}>

            {/* BACKGROUND VIDEO */}

            <video
              autoPlay
              muted
              loop
              playsInline
              className="hero-video"
            >
              <source src={slide.video} type="video/mp4" />
            </video>

            {/* CINEMATIC OVERLAY */}

            <div className="hero-overlay">

              <div className="hero-content">

                <div className="hero-eyebrow">
                  <span className="hero-eyebrow-dot"></span>
                  {slide.eyebrow}
                </div>

                <h1>{slide.title}</h1>

                <p>{slide.description}</p>

                <div className="hero-buttons">

                  <button
                    className="hero-primary-btn"
                    onClick={() => navigate(slide.primaryPath)}
                  >
                    {slide.primaryButton}
                    <span aria-hidden="true">↗</span>
                  </button>

                  <button
                    className="hero-secondary-btn"
                    onClick={() => navigate(slide.secondaryPath)}
                  >
                    {slide.secondaryButton}
                  </button>

                </div>

                <div className="hero-slide-info">
                  <span className="hero-slide-number">
                    {slide.number}
                  </span>
                  <span className="hero-slide-line"></span>
                  <span className="hero-slide-caption">
                    DISCOVER THE DIFFERENCE
                  </span>
                </div>

              </div>

              <div className="hero-decoration" aria-hidden="true">
                <span className="hero-glow hero-glow-one"></span>
                <span className="hero-glow hero-glow-two"></span>
              </div>

            </div>

          </Carousel.Item>
        ))}
      </Carousel>

      {/* STORE SECTIONS */}

      <Categories />

      <FeaturedProducts />

      <FlashSale />

      <WhyChooseUs />

      <Testimonials />

    </div>
  );
}

export default Home;

 