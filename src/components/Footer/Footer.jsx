import { Container } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (

    <div className="footer">

      <Container className="footer-content">

        <p>© 2026 SpiceKart | Fresh Indian Spices</p>

        <div className="footer-icons">
          <FaFacebookF />
          <FaInstagram />
          <FaTwitter />
          <FaWhatsapp />
        </div>

      </Container>

    </div>

  );
}

export default Footer;