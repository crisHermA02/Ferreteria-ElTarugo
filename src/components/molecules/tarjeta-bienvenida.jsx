import { Container } from "react-bootstrap";
import { Boton } from "../atoms/boton";

const VENTAJAS = [
    { titulo: "Stock a la vista", detalle: "Revisa la disponibilidad antes de ir a la tienda" },
    { titulo: "Cuenta Contratista", detalle: "10% de descuento y emisión de factura" },
    { titulo: "Horario de atención", detalle: "Lunes a Sábado de 9:00 a 19:00 hrs" },
];

function TarjetaBienvenida({ onLogin, onRegister, onCatalogo, totalProductos = 0 }) {
    return (
        <>
            <section className="portada" aria-labelledby="portada-titulo">
                <Container>
                    <div className="portada__contenido">
                        <span className="portada__ubicacion">Ferretería en La Serena, Región de Coquimbo</span>
                        <h1 id="portada-titulo" className="portada__titulo">
                            Todo lo que necesitas para tu <span>obra</span>
                        </h1>
                        <p className="portada__texto">
                            Vendemos materiales de construcción, herramientas, pinturas, gasfitería, electricidad y mucho más.
                        </p>
                        <p className="portada__dato">
                            ¡Ya llevamos 22 años trabajando
                            {totalProductos > 0 ? ` y tenemos ${totalProductos} productos en nuestro catálogo` : ''}!
                        </p>

                        <div className="portada__acciones">
                            <Boton variant="warning" size="lg" onClick={onCatalogo}>Ver catálogo</Boton>
                            {onRegister && (
                                <Boton variant="outline-light" size="lg" onClick={onRegister}>Crear cuenta</Boton>
                            )}
                            {onLogin && (
                                <Boton variant="link" size="lg" className="link-light" onClick={onLogin}>Iniciar sesión</Boton>
                            )}
                        </div>
                    </div>
                </Container>
            </section>

            <section className="portada__ventajas" aria-label="Ventajas de comprar en El Tarugo">
                <Container>
                    <ul className="portada__ventajas-lista">
                        {VENTAJAS.map((v) => (
                            <li key={v.titulo}>
                                <strong>{v.titulo}</strong>
                                <span>{v.detalle}</span>
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>
        </>
    );
}

export default TarjetaBienvenida;
