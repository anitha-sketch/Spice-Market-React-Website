import { Navbar, Nav, Container } from "react-bootstrap";
// import { GiChiliPepper } from "react-icons/gi";
function NavigationBar() {

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>

        {/* Logo */}
        <Navbar.Brand style={{fontWeight:"bold", fontSize:"24px"}}>
      {/* <GiChiliPepper />    */}
       🌶 SpiceMarket
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse>

          <Nav className="ms-auto">

            <Nav.Link onClick={() => scrollToSection("home")}>
              Home
            </Nav.Link>
            <Nav.Link onClick={() => scrollToSection("products")}>
              Products
            </Nav.Link>
             <Nav.Link onClick={() => scrollToSection("about")}>
              About
            </Nav.Link>
                <Nav.Link onClick={() => scrollToSection("contact")}>
              Contact
            </Nav.Link>
            <Nav.Link onClick={() => scrollToSection("spices")}>
              Spices
            </Nav.Link>

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default NavigationBar;