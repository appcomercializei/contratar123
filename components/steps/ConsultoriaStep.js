import ServiceCard from '../ServiceCard'
import { config } from '../../lib/config'

export default function ConsultoriaStep() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Etapa 1: Consultoria
        </h2>
        <p className="text-gray-600">
          Esta etapa é obrigatória e serve como base para todo o trabalho.
        </p>
      </div>

      <ServiceCard
        title={config.consultoria.title}
        description={config.consultoria.description}
        price={config.consultoria.price}
        delivery={config.consultoria.delivery}
        selected={true}
        locked={true}
      />
    </div>
  )
}
