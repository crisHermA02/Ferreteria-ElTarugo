import { PlantillaAdmin } from '../../components/templates/PlantillaAdmin'
import { EncabezadoPagina } from '../../components/atoms/encabezado-pagina'
import { FiltroUmbralStock } from '../../components/molecules/FiltroUmbralStock'
import { TablaItemsCriticos } from '../../components/molecules/TablaItemsCriticos'
import { useItemsCriticos } from '../../hooks/useItemsCriticos'
import { useTituloPagina } from '../../hooks/useTituloPagina'

export function ItemsCriticosAdmin() {
  useTituloPagina('Ítems Críticos - Gestión de Stock')

  const {
    itemsCriticos,
    totalCriticos,
    umbral,
    setUmbral,
    busqueda,
    setBusqueda,
    actualizarStock
  } = useItemsCriticos(5)

  return (
    <PlantillaAdmin>
      <EncabezadoPagina
        titulo="Ítems Críticos y Reposición de Stock"
        descripcion="Controla existencias bajas y reabastece productos directamente en el sistema."
      >
        <span className="badge bg-danger fs-6 px-3 py-2 rounded-pill">
          {totalCriticos} ítems bajo umbral
        </span>
      </EncabezadoPagina>

      <FiltroUmbralStock
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        umbral={umbral}
        setUmbral={setUmbral}
      />

      <TablaItemsCriticos
        items={itemsCriticos}
        actualizarStock={actualizarStock}
      />
    </PlantillaAdmin>
  )
}

export default ItemsCriticosAdmin