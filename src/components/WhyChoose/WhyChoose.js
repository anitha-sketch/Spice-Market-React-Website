import { Container, Row, Col } from "react-bootstrap";
import { FaLeaf, FaTruck, FaStar } from "react-icons/fa";
import "./WhyChoose.css";

function WhyChoose() {
  return (

    <Container className="why-section">

      <h2 className="text-center mb-5">Why Choose Our Spices</h2>

      <Row className="text-center">

        <Col md={4}>
          <FaLeaf size={40} className="icon"/>
          <h4>100% Natural</h4>
          <p>No chemicals or artificial colors.</p>
        </Col>

        <Col md={4}>
          <FaTruck size={40} className="icon"/>
          <h4>Fast Delivery</h4>
          <p>Fresh spices delivered quickly.</p>
        </Col>

        <Col md={4}>
          <FaStar size={40} className="icon"/>
          <h4>Premium Quality</h4>
          <p>Carefully selected best spices.</p>
        </Col>

      </Row>

    </Container>
  );
}

export default WhyChoose;