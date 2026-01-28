import { useState } from 'react'
import { Check, ChevronUp, Copy, Tag } from 'lucide-react'
import { config, formatCurrency } from '../lib/config'

export default function Summary({
  estruturacao,
  estrategia,
  suporte,
  total,
  originalTotal,
  couponApplied,
  couponCode,
  onCouponChange,
  onApplyCoupon,
  couponError,
  isMobile,
}) {
  const [isExpanded, setIsExpanded] = useState(!isMobile)
  const [copied, setCopied] = useState(false)

  const estrategiaOption = config.estrategia.options.find(o => o.id === estrategia)

  const handleCopyLink = async () => {
    const params = new URLSearchParams()
    params.set('estruturacao', estruturacao.join(','))
    params.set('estrategia', estrategia || '')
    params.set('suporte', suporte ? '1' : '0')
    if (couponApplied) {
      params.set('cupom', config.coupon.code)
    }
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`

    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const content = (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Consultoria Estratégica</span>
          <span className="font-medium">{formatCurrency(config.consultoria.price)}</span>
        </div>

        {estruturacao.map(serviceId => {
          const service = config.estruturacao.services.find(s => s.id === serviceId)
          if (!service) return null
          return (
            <div key={serviceId} className="flex justify-between items-center text-sm">
              <span className="text-gray-600">{service.title}</span>
              <span className="font-medium">{formatCurrency(service.price)}</span>
            </div>
          )
        })}

        {estrategiaOption && (
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Estratégia: {estrategiaOption.title}</span>
            <span className="text-gray-400 text-xs">Incluída</span>
          </div>
        )}

        {suporte && (
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Suporte 30 dias</span>
            <span className="font-medium">{formatCurrency(config.suporte.price)}</span>
          </div>
        )}
      </div>

      <div className="border-t pt-4">
        <div className="flex gap-2 mb-3">
          <div className="relative flex-1">
            <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cupom de desconto"
              value={couponCode}
              onChange={(e) => onCouponChange(e.target.value.toUpperCase())}
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={onApplyCoupon}
            className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
          >
            Aplicar
          </button>
        </div>
        {couponError && (
          <p className="text-red-500 text-xs mb-2">{couponError}</p>
        )}
        {couponApplied && (
          <div className="flex items-center gap-2 text-success-600 text-sm mb-2">
            <Check size={14} />
            <span>Cupom aplicado!</span>
          </div>
        )}
      </div>

      <div className="border-t pt-4">
        {couponApplied && (
          <div className="flex justify-between items-center text-sm text-gray-400 mb-1">
            <span>Subtotal</span>
            <span className="line-through">{formatCurrency(originalTotal)}</span>
          </div>
        )}
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-2xl font-bold text-primary-600">{formatCurrency(total)}</span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          ou 4x de <span className="font-medium text-gray-700">{formatCurrency(total / 4)}</span>/semana
        </p>
      </div>

      <button
        onClick={handleCopyLink}
        className="w-full flex items-center justify-center gap-2 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
      >
        {copied ? (
          <>
            <Check size={16} />
            <span>Link copiado!</span>
          </>
        ) : (
          <>
            <Copy size={16} />
            <span>Gerar link desta proposta</span>
          </>
        )}
      </button>
    </div>
  )

  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full px-4 py-3 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Total</span>
            <span className="text-xl font-bold text-primary-600">{formatCurrency(total)}</span>
          </div>
          <ChevronUp
            size={20}
            className={`text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
        {isExpanded && (
          <div className="px-4 pb-4 max-h-[60vh] overflow-y-auto">
            {content}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-24">
      <h3 className="font-semibold text-gray-900 mb-4">Resumo da Proposta</h3>
      {content}
    </div>
  )
}
