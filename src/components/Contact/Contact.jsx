import { Container, Form, Button } from "react-bootstrap";

function Contact() {
  return (
    <div id="contact" style={{padding:"100px 0"}}>

      <Container style={{maxWidth:"600px"}}>

        <h2 className="text-center mb-4">
          Contact Us
        </h2>

        <Form>

          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your name" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="Enter your email" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Message</Form.Label>
            <Form.Control as="textarea" rows={3} />
          </Form.Group>

          <Button variant="dark" className="w-100">
            Send Message
          </Button>

        </Form>

      </Container>

    </div>
  );
}

export default Contact;