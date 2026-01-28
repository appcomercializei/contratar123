import { Radio, Rocket, Users } from 'lucide-react'

const iconMap = {
  Radio: Radio,
  Rocket: Rocket,
  Users: Users,
}

export default function StrategyCard({ icon, title, description, selected, onChange }) {
  const Icon = iconMap[icon] || Radio

  return (
    <div
      onClick={() => onChange?.()}
      className={`
        relative rounded-xl border-2 p-5 cursor-pointer transition-all duration-200
        ${selected
          ? 'border-primary-500 bg-white ring-2 ring-primary-100'
          : 'border-gray-200 bg-white hover:border-gray-300'
        }
      `}
    >
      <div className="flex items-center gap-4">
        <div
          className={`
            w-4 h-4 rounded-full border-2 flex items-center justify-center
            transition-all duration-200
            ${selected ? 'border-primary-600' : 'border-gray-300'}
          `}
        >
          {selected && (
            <div className="w-2 h-2 rounded-full bg-primary-600" />
          )}
        </div>

        <div
          className={`
            w-12 h-12 rounded-lg flex items-center justify-center
            ${selected ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-500'}
          `}
        >
          <Icon size={24} />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
    </div>
  )
}
