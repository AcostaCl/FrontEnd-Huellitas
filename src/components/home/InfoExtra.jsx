import { Card } from "react-bootstrap";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const infoExtra = () => {
  return (
    <>
      <section className="marcas">
        <h2 className="fw-bold mb-5">Marcas con las que trabajamos</h2>
        <div className="marcas-container">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Royal-Canin-Logo.svg/1280px-Royal-Canin-Logo.svg.png"
            alt="ROYAL CANIN"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Royal-Canin-Logo.svg/1280px-Royal-Canin-Logo.svg.png"
            alt="Marca"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Royal-Canin-Logo.svg/1280px-Royal-Canin-Logo.svg.png"
            alt="Marca"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Royal-Canin-Logo.svg/1280px-Royal-Canin-Logo.svg.png"
            alt="Marca"
          />
        </div>
      </section>
      <section className="comentarios">
        <h2 className="fw-bold mb-2">Lo que dicen nuestros clientes</h2>
        <p className="comentarios-subtitulo">
          La confianza de nuestros clientes es nuestra mayor recompensa
        </p>
        <div className="comentarios-container">
          <Card className="comentario-card">
            <Card.Body>
              <FaQuoteLeft className="quote-icon" />
              <div className="estrellas">
                <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
              </div>
              <Card.Text className="comentario-texto">
                "Excelente atención para mi perrito Coco. El Dr. Pérez fue muy
                amable y profesional. Definitivamente regresaremos para sus
                próximas vacunas."
              </Card.Text>
              <div className="comentario-autor">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
                  alt="María López"
                  className="autor-img"
                />
                <div className="autor-info">
                  <h6>María López</h6> <span>Dueña de Coco</span>
                </div>
              </div>
            </Card.Body>
          </Card>
          <Card className="comentario-card">
            <Card.Body>
              <FaQuoteLeft className="quote-icon" />
              <div className="estrellas">
                <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
              </div>
              <Card.Text className="comentario-texto">
                "Mi gatita Luna estaba muy enferma y gracias al equipo de esta
                veterinaria se recuperó completamente. Gracias por salvar a mi
                bebé."
              </Card.Text>
              <div className="comentario-autor">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
                  alt="Carlos Rodríguez"
                  className="autor-img"
                />
                <div className="autor-info">
                  <h6>Carlos Rodríguez</h6> <span>Dueño de Luna</span>
                </div>
              </div>
            </Card.Body>
          </Card>
          <Card className="comentario-card">
            <Card.Body>
              <FaQuoteLeft className="quote-icon" />
              <div className="estrellas">
                <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
              </div>
              <Card.Text className="comentario-texto">
                "Servicio de estética increíble. Mi Firulais quedó hermoso
                después de su baño y corte. El personal es muy cariñoso con las
                mascotas."
              </Card.Text>
              <div className="comentario-autor">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
                  alt="Ana Martínez"
                  className="autor-img"
                />
                <div className="autor-info">
                  <h6>Ana Martínez</h6> <span>Dueña de Firulais</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </section>
      <section className="equipo">
        <h2 className="fw-bold">Nuestro equipo médico</h2>
        <p className="text-muted ">
          Conoce a nuestro equipo de profesionales dedicados a cuidar de tus
          mascotas.
        </p>
        <div className="equipo-container">
          <Card>
            <Card.Img src="https://plus.unsplash.com/premium_photo-1677165479422-bc6eb405bd21?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dg" />
            <Card.Body>
              <Card.Title>Dra. Ana García</Card.Title>
              <Card.Text>Especialista en felinos</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img src="https://plus.unsplash.com/premium_photo-1677165479422-bc6eb405bd21?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dg" />
            <Card.Body>
              <Card.Title>Dr. Carlos Pérez</Card.Title>
              <Card.Text>Cirugía veterinaria</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img src="https://plus.unsplash.com/premium_photo-1677165479422-bc6eb405bd21?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dg" />
            <Card.Body>
              <Card.Title>Dra. Laura Gómez</Card.Title>
              <Card.Text>Dermatología</Card.Text>
            </Card.Body>
          </Card>
        </div>
      </section>
    </>
  );
};

export default infoExtra;
