import Image from 'next/image'
import { ClipboardList, Settings, Target, Headphones } from 'lucide-react'
import { config } from '../../lib/config'

const iconMap = {
  ClipboardList: ClipboardList,
  Settings: Settings,
  Target: Target,
  Headphones: Headphones,
}

export default function LandingStep({ onStart }) {
  const { landing } = config

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mx-auto mb-6">
          <Image
            src="/logo.png"
            alt="123 VENDER"
            width={180}
            height={180}
            className="mx-auto"
            priority
          />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {landing.title}
        </h1>

        <p className="text-lg text-gray-600 mb-10">
          {landing.subtitle}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-10 max-w-md mx-auto">
          {landing.etapas.map((etapa, index) => {
            const Icon = iconMap[etapa.icon] || ClipboardList
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-4 text-left"
              >
                <div className="w-10 h-10 bg-accent-50 rounded-lg flex items-center justify-center mb-3">
                  <Icon size={20} className="text-accent-500" />
                </div>
                <p className="text-sm font-medium text-gray-700">{etapa.title}</p>
              </div>
            )
          })}
        </div>

        <button
          onClick={onStart}
          className="px-8 py-4 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-colors shadow-lg shadow-accent-200"
        >
          {landing.buttonText}
        </button>
      </div>
    </div>
  )
}
