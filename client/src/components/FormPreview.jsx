import { X } from 'lucide-react'
import FormField from './FormField'

const FormPreview = ({ form, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Form Preview</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{form.title}</h1>
            {form.description && (
              <p className="text-gray-600">{form.description}</p>
            )}
          </div>

          {form.fields.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No fields added yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {form.fields.map((field) => (
                <FormField key={field.id} field={field} disabled />
              ))}
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-gray-200">
            <button
              disabled
              className="w-full btn-primary opacity-50 cursor-not-allowed"
            >
              Submit (Preview Mode)
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FormPreview
