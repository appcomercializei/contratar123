import { Check, MessageCircle } from 'lucide-react'
import { config, formatCurrency, generateWhatsAppUrl } from '../../lib/config'

export default function ResumoStep({
  estruturacao,
  estrategia,
  suporte,
  total,
  originalTotal,
  couponApplied,
}) {
  const estrategiaOption = config.estrategia.options.find(o => o.id === estrategia)

  const proposal = {
    estruturacao,
    estrategia,
    suporte,
    total,
    originalTotal,
    couponApplied,
  }

  const handleWhatsApp = () => {
    const url = generateWhatsAppUrl(proposal)
    window.open(url, '_blank')
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Etapa 5: Resumo da Proposta
        </h2>
        <p className="text-gray-600">
          Confira os detalhes da sua proposta personalizada.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
            <Check size={16} className="text-primary-600" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-gray-900">Consultoria Estratégica</p>
            <p className="text-sm text-gray-500">Obrigatória</p>
          </div>
          <span className="font-semibold text-gray-900">
            {formatCurrency(config.consultoria.price)}
          </span>
        </div>

        {estruturacao.length > 0 && (
          <div className="pb-4 border-b border-gray-100">
            <p className="font-medium text-gray-900 mb-3">Estruturação Técnica</p>
            <div className="space-y-2">
              {estruturacao.map(serviceId => {
                const service = config.estruturacao.services.find(s => s.id === serviceId)
                if (!service) return null
                return (
                  <div key={serviceId} className="flex justify-between text-sm">
                    <span className="text-gray-600">{service.title}</span>
                    <span className="font-medium">{formatCurrency(service.price)}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {estrategiaOption && (
          <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
            <div className="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
              <Check size={16} className="text-success-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">Estratégia: {estrategiaOption.title}</p>
              <p className="text-sm text-gray-500">{estrategiaOption.description}</p>
            </div>
            <span className="text-sm text-gray-400">Incluída</span>
          </div>
        )}

        {suporte && (
          <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <Check size={16} className="text-primary-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">Suporte e Acompanhamento</p>
              <p className="text-sm text-gray-500">{config.suporte.duration}</p>
            </div>
            <span className="font-semibold text-gray-900">
              {formatCurrency(config.suporte.price)}
            </span>
          </div>
        )}

        <div className="pt-2">
          {couponApplied && (
            <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
              <span>Subtotal</span>
              <span className="line-through">{formatCurrency(originalTotal)}</span>
            </div>
          )}
          {couponApplied && (
            <div className="flex justify-between items-center text-sm text-success-600 mb-2">
              <span>Desconto do cupom</span>
              <span>-{formatCurrency(originalTotal - total)}</span>
            </div>
          )}
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-gray-900">Total</span>
            <span className="text-3xl font-bold text-primary-600">{formatCurrency(total)}</span>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-right">
            4x de <span className="font-semibold text-gray-700">{formatCurrency(total / 4)}</span> por semana
          </p>
        </div>
      </div>

      <button
        onClick={handleWhatsApp}
        className="w-full flex items-center justify-center gap-3 py-4 bg-success-500 text-white font-semibold rounded-xl hover:bg-success-600 transition-colors shadow-lg shadow-success-200"
      >
        <MessageCircle size={24} />
        <span>Falar no WhatsApp</span>
      </button>
    </div>
  )
}
