import { Container, Row, Col } from "react-bootstrap";

import turmeric from "../../assets/termeric.avif";
import pepper from "../../assets/pepper.jpg";
import chilli from "../../assets/chili.jpg";
import cardamom from "../../assets/cardamom.jpg";

function Spices() {

  const spices = [
    { name: "Turmeric", img: turmeric },
    { name: "Pepper", img: pepper },
    { name: "Chilli", img: chilli },
    { name: "Cardamom", img: cardamom }
  ];

  return (
    <div id="spices" style={{ padding: "100px 0" }}>

      <Container>

        <h2 className="text-center mb-5">
          Our Spices
        </h2>

        <Row>

          {spices.map((item, index) => (

            <Col md={3} sm={6} key={index} className="text-center mb-4">

              <img
                src={item.img}
                alt={item.name}
                style={{
                  width: "180px",
                  height: "180px",
                  borderRadius: "50%",
                  objectFit: "cover"
                }}
              />

              <h5 className="mt-3">{item.name}</h5>

            </Col>

          ))}

        </Row>

      </Container>

    </div>
  );
}

export default Spices;