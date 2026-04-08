import { Card, Button } from "react-bootstrap";
import { Link } from "react-router";

const Products = () => {
  return (
    <section className="productos py-5">
      <div className="container">
        <h2 className="text-center mb-4 fw-bold">Productos Destacados</h2>
        <div className="row g-4 justify-content-center">
          <article className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Card className="producto-card h-100">
              <Card.Header className="producto-header">
                <h5 className="mb-1">ALIMENTO PREMIUM</h5>
                <p className="mb-0">Nutrición completa para perros adultos</p>
              </Card.Header>
              <Card.Img
                variant="top"
                src="https://images.unsplash.com/photo-1658418171785-6effc7240676?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                className="producto-img"
              />
              <Card.Body className="d-flex flex-column">
                <p className="producto-precio">$13.00</p>
                <div className=" mb-3">
                  <p>Alimento para perros adultos. Marca Premium</p>
                </div>
                <Button
                  as={Link}
                  to="/planes-info"
                  className="btn-producto mt-auto"
                >
                  Ver más
                </Button>
              </Card.Body>
            </Card>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Products;
