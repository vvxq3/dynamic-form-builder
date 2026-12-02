import { Type, Hash, ChevronDown, Circle, CheckSquare, Calendar } from 'lucide-react'

const fieldTypes = [
  { type: 'text', label: 'Text', icon: Type },
  { type: 'number', label: 'Number', icon: Hash },
  { type: 'dropdown', label: 'Dropdown', icon: ChevronDown },
  { type: 'radio', label: 'Radio', icon: Circle },
  { type: 'checkbox', label: 'Checkbox', icon: CheckSquare },
  { type: 'date', label: 'Date', icon: Calendar },
]

const FieldPalette = ({ onAddField }) => {
  return (
    <div className="card lg:sticky lg:top-20">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
        Field Types
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
        {fieldTypes.map(({ type, label, icon: Icon }) => (
          <button
            key={type}
            onClick={() => onAddField(type)}
            className="w-full flex items-center justify-center lg:justify-start space-x-3 p-3 rounded-lg border border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all group"
          >
            <Icon className="w-5 h-5 text-gray-400 group-hover:text-primary-600" />
            <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default FieldPalette
