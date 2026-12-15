import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import { TarjetaBlog } from '../components/molecules/tarjeta-blog'
import { useTituloPagina } from '../hooks/useTituloPagina'

export const entradasBlog = [
    {
        id: 1,
        categoria: 'Pinturas y Acabados',
        lectura: '3 min de lectura',
        titulo: 'Cómo elegir la brocha adecuada para tu proyecto',
        resumen: 'No todas las brochas son iguales. Descubre cuál usar para esmaltes, látex o barnices y logra un acabado profesional en tu hogar.',
        fecha: '15 Octubre 2026',
        contenido: [
            'Pintar una habitación o renovar un mueble puede cambiar por completo un espacio, pero elegir la herramienta incorrecta suele dejar marcas visibles o desprendimiento de cerdas.',
            '1. Cerdas sintéticas (nylon o poliéster): Son ideales para pinturas al agua como látex, acrílicos y esmaltes al agua. No absorben humedad, mantienen su firmeza y facilitan una limpieza rápida.',
            '2. Cerdas naturales: Recomendadas para pinturas al aceite, esmaltes sintéticos, barnices y protectores de madera, ya que retienen mejor el producto y dejan un acabado más parejo.',
            '3. Ancho según superficie: Usa brochas de 1" a 2" para marcos de ventanas, guardapolvos y esquinas; de 3" a 4" para muros pequeños o puertas, combinándolas con rodillo de chiporro corto o medio en superficies amplias.'
        ]
    },
    {
        id: 2,
        categoria: 'Herramientas Manuales',
        lectura: '4 min de lectura',
        titulo: 'Herramientas básicas que no pueden faltar en tu casa',
        resumen: '¿Se soltó una bisagra o necesitas instalar una repisa? Conoce el kit esencial que todo hogar debería tener a mano.',
        fecha: '02 Octubre 2026',
        contenido: [
            'Contar con un set básico de herramientas te permite resolver reparaciones cotidianas sin esperar asistencia técnica ni improvisar con objetos inadecuados.',
            '1. Martillo carpintero de 16 oz: Su uña curva permite tanto clavar con precisión como extraer clavos doblados sin dañar la madera.',
            '2. Juego de destornilladores (cruz PH2 y paleta): Indispensables para apretar bisagras, enchufes (siempre cortando la energía primero) y armar muebles.',
            '3. Alicate universal y llave ajustable (francesa): El alicate sirve para sujetar piezas o cortar cables, mientras que la llave ajustable es clave para apretar flexibles y tuercas en gasfitería básica.',
            '4. Huincha de medir de 5 metros y nivel de burbuja: La dupla fundamental para colgar cuadros, cortineros o repisas totalmente derechos.'
        ]
    },
    {
        id: 3,
        categoria: 'Gasfitería y Mantención',
        lectura: '3 min de lectura',
        titulo: 'Cómo sellar correctamente uniones roscadas con cinta teflón',
        resumen: 'Evita filtraciones y goteos en llaves de jardín, duchas o flexibles siguiendo la técnica correcta de aplicación de teflón.',
        fecha: '20 Octubre 2026',
        contenido: [
            'Una fuga lenta en una unión roscada puede aumentar la cuenta del agua y provocar humedad en muros. Aplicar bien la cinta de PTFE (teflón) toma menos de dos minutos y asegura un sello hermético.',
            '1. Limpia los hilos: Retira restos de teflón antiguo, sarro o suciedad de la rosca macho antes de comenzar.',
            '2. Sentido de enrollado: Envuelve la cinta siempre en el mismo sentido en que se aprieta la tuerca (sentido horario mirando la rosca de frente), para que al enroscar no se desenrolle ni se corra.',
            '3. Cantidad de vueltas: Aplica entre 5 y 7 vueltas firmes y superpuestas dejando libre el primer hilo de la punta para facilitar el inicio del enrosque sin rasgar la cinta.'
        ]
    }
]

export function Blog() {
    useTituloPagina('Blog y Consejos')

    return (
        <PlantillaPublica>
            <EncabezadoPagina
                titulo="Blog y Consejos"
                descripcion="Descubre guías prácticas, tips de mantención y recomendaciones de nuestros especialistas."
            />
            <div className="row g-4">
                {entradasBlog.map((entrada) => (
                    <div key={entrada.id} className="col-md-6 col-lg-4">
                        <TarjetaBlog {...entrada} />
                    </div>
                ))}
            </div>
        </PlantillaPublica>
    )
}
export default Blog