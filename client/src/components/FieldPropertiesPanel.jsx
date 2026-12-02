import { Plus, X } from 'lucide-react'

const FieldPropertiesPanel = ({ field, onUpdate }) => {
  if (!field) {
    return (
      <div className="card lg:sticky lg:top-20">
        <div className="text-center py-8 text-gray-500">
          <p>Select a field to edit its properties</p>
        </div>
      </div>
    )
  }

  const hasOptions = ['dropdown', 'radio', 'checkbox'].includes(field.type)

  const addOption = () => {
    const newOptions = [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`]
    onUpdate({ options: newOptions })
  }

  const updateOption = (index, value) => {
    const newOptions = [...field.options]
    newOptions[index] = value
    onUpdate({ options: newOptions })
  }

  const removeOption = (index) => {
    const newOptions = field.options.filter((_, i) => i !== index)
    onUpdate({ options: newOptions })
  }

  return (
    <div className="card lg:sticky lg:top-20 max-h-[calc(100vh-120px)] overflow-y-auto">
      <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
        Field Properties
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Label
          </label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => onUpdate({ label: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Placeholder
          </label>
          <input
            type="text"
            value={field.placeholder}
            onChange={(e) => onUpdate({ placeholder: e.target.value })}
            className="input-field"
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="required"
            checked={field.required}
            onChange={(e) => onUpdate({ required: e.target.checked })}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <label htmlFor="required" className="text-sm font-medium text-gray-700">
            Required field
          </label>
        </div>

        {hasOptions && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Options
            </label>
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    className="input-field"
                  />
                  <button
                    onClick={() => removeOption(index)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addOption}
                className="w-full flex items-center justify-center space-x-2 p-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="text-sm font-medium">Add Option</span>
              </button>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">
            <p><strong>Field ID:</strong> {field.id}</p>
            <p><strong>Type:</strong> {field.type}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FieldPropertiesPanel
