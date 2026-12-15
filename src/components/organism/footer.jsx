import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';

export function Footer() {
    return (
        <footer className="bg-dark text-white pt-5 pb-3 mt-auto border-top border-3 border-warning">
            <Container>
                <Row className="g-4">
                    <Col md={5}>
                        <p className="h5 fw-bold mb-2">
                            Ferretería <span className="text-warning">El Tarugo</span>
                        </p>
                        <p className="small text-white-50 mb-0">
                            Materiales de construcción, herramientas, pinturas, gasfitería y electricidad en La Serena, Región de Coquimbo.
                        </p>
                    </Col>

                    <Col sm={6} md={4}>
                        <p className="fw-bold text-warning mb-2">Contacto</p>
                        <ul className="list-unstyled small mb-2">
                            <li className="mb-1"><strong>Dirección:</strong> La Serena, Región de Coquimbo</li>
                            <li className="mb-1"><strong>Teléfono:</strong> +56 51 234 5678</li>
                            <li className="mb-1"><strong>Correo:</strong> contacto@eltarugo.cl</li>
                            <li><strong>Horario:</strong> Lunes a Sábado de 9:00 a 19:00 hrs</li>
                        </ul>
                        <Link to="/contacto" className="btn btn-sm btn-outline-warning">
                            Enviar mensaje / Ver mapa
                        </Link>
                    </Col>

                    <Col sm={6} md={3}>
                        <p className="fw-bold text-warning mb-2">Navegación</p>
                        <ul className="list-unstyled small mb-0">
                            <li className="mb-1"><Link to="/nosotros" className="link-light text-decoration-none">Nosotros</Link></li>
                            <li className="mb-1"><Link to="/catalogo" className="link-light text-decoration-none">Catálogo</Link></li>
                            <li className="mb-1"><Link to="/ofertas" className="link-light text-decoration-none">Ofertas</Link></li>
                            <li className="mb-1"><Link to="/blog" className="link-light text-decoration-none">Blog y Consejos</Link></li>
                            <li><Link to="/contacto" className="link-light text-decoration-none">Contacto y Ubicación</Link></li>
                        </ul>
                    </Col>
                </Row>

                <p className="small text-white-50 text-center border-top border-secondary mt-4 pt-3 mb-0">
                    &copy; Ferretería El Tarugo - 2026
                </p>
            </Container>
        </footer>
    );
}

export default Footer;