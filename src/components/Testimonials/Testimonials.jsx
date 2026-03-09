import { Container, Row, Col, Card } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import "./Testimonials.css";

function Testimonials() {

  const reviews = [
    {
      name: "Priya Sharma",
      text: "The spices are very fresh and aromatic. My dishes taste amazing now!",
    },
    {
      name: "Rahul Nair",
      text: "Excellent quality spices and fast delivery. Highly recommended!",
    },
    {
      name: "Anjali Patel",
      text: "Authentic flavors just like traditional Indian spices. Loved it!",
    }
  ];

  return (
    <div className="testimonial-section">

      <Container>

        <h2 className="text-center mb-5">
          What Our Customers Say
        </h2>

        <Row>

          {reviews.map((review, index) => (

            <Col md={4} sm={12} key={index} className="mb-4">

              <Card className="testimonial-card">

                <Card.Body>

                  <div className="stars">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>

                  <Card.Text className="testimonial-text">
                    "{review.text}"
                  </Card.Text>

                  <h6 className="testimonial-name">
                    - {review.name}
                  </h6>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

      </Container>

    </div>
  );
}

export default Testimonials;