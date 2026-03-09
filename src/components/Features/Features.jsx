import { Container, Row, Col } from "react-bootstrap";
import { FaLeaf, FaTruck, FaStar } from "react-icons/fa";

function Features() {
  return (

    <Container className="features-section">

      <h2>Why Choose Our Spices</h2>

      <Row className="mt-4">

        <Col md={4}>
          <FaLeaf size={40} color="green"/>
          <h5>100% Natural</h5>
        </Col>

        <Col md={4}>
          <FaTruck size={40} color="orange"/>
          <h5>Fast Delivery</h5>
        </Col>

        <Col md={4}>
          <FaStar size={40} color="gold"/>
          <h5>Premium Quality</h5>
        </Col>

      </Row>

    </Container>

  );
}

export default Features;