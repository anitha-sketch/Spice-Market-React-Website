import { Container, Row, Col } from "react-bootstrap";
import "./Products.css";

import turmeric from "../../assets/termeric.avif";
import chilli from "../../assets/chili.jpg";
import pepper from "../../assets/pepper.jpg";
import garam from "../../assets/garam.webp";
import cinnamon from "../../assets/cinnamon.jpg";
import cardamom from "../../assets/cardamom.jpg";
import cloves from "../../assets/cloves.jpg";
import cumin from "../../assets/cumin.webp";

function Products() {

const spices = [
  { name:"Turmeric Powder", img:turmeric, desc:"Pure turmeric with natural color and aroma." },
  { name:"Red Chilli Powder", img:chilli, desc:"Spicy and flavorful chilli powder." },
  { name:"Black Pepper", img:pepper, desc:"Premium whole black pepper from farms." },
  { name:"Garam Masala", img:garam, desc:"Traditional Indian spice blend." },
  { name:"Cinnamon", img:cinnamon, desc:"Sweet aromatic cinnamon sticks." },
  { name:"Cardamom", img:cardamom, desc:"Fresh green cardamom with strong aroma." },
  { name:"Cloves", img:cloves, desc:"Premium cloves perfect for cooking." },
  { name:"Cumin Seeds", img:cumin, desc:"Organic cumin seeds for authentic taste." }
];

  return (

    <section id="products" className="products-section">

      <Container>

        <h2 className="text-center mb-5">Best Products</h2>

        <Row className="text-center">

          {spices.map((spice,index)=>(

            <Col lg={3} md={4} sm={6} xs={6} key={index} className="mb-4">

              <div className="spice-item">

                <div className="spice-img-wrapper">

                  <img
                    src={spice.img}
                    alt={spice.name}
                    className="spice-img"
                  />

                </div>

                <h5 className="spice-title">{spice.name}</h5>

                <p className="spice-desc">{spice.desc}</p>

              </div>

            </Col>

          ))}

        </Row>

      </Container>

    </section>

  );
}

export default Products;