import { Container, Row, Col, Button } from "react-bootstrap";
import "./About.css";
import img from "../../assets/spice4.jpg";
import { FaCheckCircle } from "react-icons/fa";

function About() {
  return (

    <div id="about">

      <Container className="about-section">

        <Row className="align-items-center">

          <Col md={6} className="mb-4">
            <img
              src={img}
              className="about-img"
              alt="spices"
            />
          </Col>

          <Col md={6}>

            <h2 className="about-title">Our Brand Story</h2>

            <p className="about-text">
              SpiceKart brings authentic Indian spices directly from farmers
              to your kitchen. Every spice is carefully selected to preserve
              its natural aroma, freshness and traditional taste.
            </p>

            <p className="about-text">
              We work closely with trusted farms across India to ensure
              high-quality spices without artificial processing.
            </p>

            <ul className="about-list">
              <li><FaCheckCircle />  100% Natural Spices</li>
              <li><FaCheckCircle />  Direct From Indian Farms</li>
              <li><FaCheckCircle />  Premium Quality Processing</li>
              <li><FaCheckCircle />  Rich Aroma & Fresh Taste</li>
            </ul>

            <Button variant="warning" className="about-btn">
              Explore Our Spices
            </Button>

          </Col>

        </Row>

      </Container>

    </div>

  );
}

export default About;