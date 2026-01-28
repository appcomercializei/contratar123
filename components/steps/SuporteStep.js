import { Check, Info } from 'lucide-react'
import { config, formatCurrency } from '../../lib/config'

export default function SuporteStep({ enabled, onToggle }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Etapa 4: Suporte e Acompanhamento
        </h2>
        <p className="text-gray-600">
          Adicione suporte profissional para os primeiros 30 dias.
        </p>
      </div>

      <div
        onClick={onToggle}
        className={`
          relative rounded-xl border-2 p-5 cursor-pointer transition-all duration-200
          ${enabled
            ? 'border-primary-500 bg-white ring-2 ring-primary-100'
            : 'border-gray-200 bg-white hover:border-gray-300'
          }
        `}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              onClick={(e) => {
                e.stopPropagation()
                onToggle()
              }}
              className={`
                relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                ${enabled ? 'bg-primary-600' : 'bg-gray-200'}
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow
                  ${enabled ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
            <div>
              <h3 className="font-semibold text-gray-900">{config.suporte.title}</h3>
              <p className="text-sm text-gray-500">{config.suporte.duration}</p>
            </div>
          </div>
          <span className="text-lg font-bold text-primary-600">
            {formatCurrency(config.suporte.price)}
          </span>
        </div>

        <ul className="space-y-2 mb-4">
          {config.suporte.description.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
              <Check size={14} className="text-success-500 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
          <Info size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-gray-500">{config.suporte.note}</p>
        </div>
      </div>
    </div>
  )
}
