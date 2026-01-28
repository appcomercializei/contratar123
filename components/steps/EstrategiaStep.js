import { AlertCircle } from 'lucide-react'
import StrategyCard from '../StrategyCard'
import { config } from '../../lib/config'

export default function EstrategiaStep({ selected, onSelect, error }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Etapa 3: Escolha de Estratégia
        </h2>
        <p className="text-gray-600">
          Selecione uma estratégia de alcance para o seu e-commerce.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="space-y-3">
        {config.estrategia.options.map(option => (
          <StrategyCard
            key={option.id}
            icon={option.icon}
            title={option.title}
            description={option.description}
            selected={selected === option.id}
            onChange={() => onSelect(option.id)}
          />
        ))}
      </div>
    </div>
  )
}
