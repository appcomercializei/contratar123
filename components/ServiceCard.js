import { Check, Lock } from 'lucide-react'
import { formatCurrency } from '../lib/config'

export default function ServiceCard({
  title,
  description,
  price,
  delivery,
  selected,
  locked,
  onChange,
}) {
  return (
    <div
      onClick={() => !locked && onChange?.(!selected)}
      className={`
        relative rounded-xl border-2 p-5 transition-all duration-200
        ${locked
          ? 'border-primary-200 bg-primary-50 cursor-not-allowed'
          : selected
            ? 'border-primary-500 bg-white ring-2 ring-primary-100 cursor-pointer'
            : 'border-gray-200 bg-white hover:border-gray-300 cursor-pointer'
        }
      `}
    >
      {locked && (
        <div className="absolute top-4 right-4 text-primary-400">
          <Lock size={18} />
        </div>
      )}

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {!locked && (
            <div
              className={`
                w-5 h-5 rounded border-2 flex items-center justify-center
                transition-all duration-200
                ${selected
                  ? 'bg-primary-600 border-primary-600'
                  : 'border-gray-300 bg-white'
                }
              `}
            >
              {selected && <Check size={14} className="text-white" />}
            </div>
          )}
          <h3 className="font-semibold text-gray-900">{title}</h3>
        </div>
        <span className="text-lg font-bold text-primary-600">
          {formatCurrency(price)}
        </span>
      </div>

      {description && (
        <ul className="space-y-1.5 mb-3">
          {description.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
              <Check size={14} className="text-success-500 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {delivery && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            <span className="font-medium text-gray-700">Entrega:</span> {delivery}
          </p>
        </div>
      )}
    </div>
  )
}
