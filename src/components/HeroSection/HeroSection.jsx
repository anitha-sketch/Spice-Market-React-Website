import { Container, Button } from "react-bootstrap";
import "./HeroSection.css";

function HeroSection() {
  return (
    <div id="home" className="hero-section">

      <Container className="hero-content">

        <h1 className="hero-title">
          Authentic Indian Spices
        </h1>

        <p className="hero-text">
          Discover premium spices sourced directly from farms across India.
        </p>

        <Button variant="warning" className="hero-btn">
          Shop Now
        </Button>

      </Container>

    </div>
  );
}

export default HeroSection;