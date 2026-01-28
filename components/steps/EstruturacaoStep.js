import { AlertTriangle } from 'lucide-react'
import ServiceCard from '../ServiceCard'
import { config } from '../../lib/config'

export default function EstruturacaoStep({ selected, onToggle }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Etapa 2: Estruturação Técnica
        </h2>
        <p className="text-gray-600">
          Selecione os serviços de estruturação que deseja incluir.
        </p>
      </div>

      <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <AlertTriangle size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-700">
          {config.estruturacao.warning}
        </p>
      </div>

      <div className="space-y-3">
        {config.estruturacao.services.map(service => (
          <ServiceCard
            key={service.id}
            title={service.title}
            price={service.price}
            selected={selected.includes(service.id)}
            onChange={() => onToggle(service.id)}
          />
        ))}
      </div>
    </div>
  )
}
