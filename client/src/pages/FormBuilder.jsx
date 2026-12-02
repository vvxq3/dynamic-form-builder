import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Save, Eye, ArrowLeft, Plus, ExternalLink } from 'lucide-react'
import { formAPI } from '../services/api'
import toast from 'react-hot-toast'
import { generateFieldId } from '../lib/utils'
import FieldPalette from '../components/FieldPalette'
import SortableField from '../components/SortableField'
import FieldPropertiesPanel from '../components/FieldPropertiesPanel'
import FormPreview from '../components/FormPreview'

const FormBuilder = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    description: '',
    fields: [],
    isPublished: false,
  })
  const [selectedField, setSelectedField] = useState(null)
  const [showPreview, setShowPreview] = useState(false)
  const [loading, setLoading] = useState(true)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    if (id) {
      fetchForm()
    } else {
      setLoading(false)
    }
  }, [id])

  const fetchForm = async () => {
    try {
      const response = await formAPI.getById(id)
      setForm(response.data)
    } catch (error) {
      toast.error('Failed to fetch form')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveForm = async () => {
    if (!form.title.trim()) {
      toast.error('Please enter a form title')
      return
    }

    try {
      if (id) {
        await formAPI.update(id, form)
        toast.success('Form saved!')
      } else {
        const response = await formAPI.create(form)
        toast.success('Form created!')
        navigate(`/builder/${response.data._id}`, { replace: true })
      }
    } catch (error) {
      toast.error('Failed to save form')
    }
  }

  const handlePublishForm = async () => {
    if (!form.title.trim()) {
      toast.error('Please enter a form title')
      return
    }

    if (form.fields.length === 0) {
      toast.error('Please add at least one field')
      return
    }

    try {
      const updatedForm = { ...form, isPublished: !form.isPublished }
      await formAPI.update(id, updatedForm)
      setForm(updatedForm)
      toast.success(updatedForm.isPublished ? 'Form published!' : 'Form unpublished!')
    } catch (error) {
      toast.error('Failed to publish form')
    }
  }

  const addField = (type) => {
    const newField = {
      id: generateFieldId(),
      type,
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      placeholder: '',
      required: false,
      options: type === 'dropdown' || type === 'radio' || type === 'checkbox' ? ['Option 1'] : [],
      order: form.fields.length,
    }
    setForm({ ...form, fields: [...form.fields, newField] })
    setSelectedField(newField.id)
  }

  const updateField = (fieldId, updates) => {
    setForm({
      ...form,
      fields: form.fields.map((field) =>
        field.id === fieldId ? { ...field, ...updates } : field
      ),
    })
  }

  const removeField = (fieldId) => {
    setForm({
      ...form,
      fields: form.fields.filter((field) => field.id !== fieldId),
    })
    if (selectedField === fieldId) {
      setSelectedField(null)
    }
  }

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (active.id !== over.id) {
      setForm((prev) => {
        const oldIndex = prev.fields.findIndex((f) => f.id === active.id)
        const newIndex = prev.fields.findIndex((f) => f.id === over.id)
        const newFields = arrayMove(prev.fields, oldIndex, newIndex)
        return { ...prev, fields: newFields.map((f, i) => ({ ...f, order: i })) }
      })
    }
  }

  const copyFormUrl = () => {
    const url = `${window.location.origin}/form/${form.uniqueUrl}`
    navigator.clipboard.writeText(url)
    toast.success('Form URL copied to clipboard!')
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (showPreview) {
    return (
      <FormPreview
        form={form}
        onClose={() => setShowPreview(false)}
      />
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex justify-between items-start flex-wrap gap-4">
          <div className="flex-1 min-w-0 mr-4">
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Form Title"
              className="text-2xl md:text-3xl font-bold w-full border-none focus:outline-none focus:ring-0 bg-transparent mb-2"
            />
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Form description (optional)"
              className="w-full border-none focus:outline-none focus:ring-0 bg-transparent text-gray-600 resize-none"
              rows="2"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowPreview(true)}
              className="btn-secondary flex items-center space-x-2 text-sm md:text-base"
            >
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">Preview</span>
            </button>
            <button
              onClick={handleSaveForm}
              className="btn-primary flex items-center space-x-2 text-sm md:text-base"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Save</span>
            </button>
            {id && (
              <>
                <button
                  onClick={handlePublishForm}
                  className={`${
                    form.isPublished ? 'btn-secondary' : 'btn-primary'
                  } flex items-center space-x-2 text-sm md:text-base`}
                >
                  <span>{form.isPublished ? 'Unpublish' : 'Publish'}</span>
                </button>
                {form.isPublished && (
                  <button
                    onClick={copyFormUrl}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile: Stack vertically, Desktop: 3-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Field Palette */}
        <div className="lg:col-span-2">
          <FieldPalette onAddField={addField} />
        </div>

        {/* Form Canvas */}
        <div className="lg:col-span-7">
          <div className="card min-h-[500px]">
            <h3 className="text-lg font-semibold mb-4">Form Fields</h3>
            {form.fields.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <Plus className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>Drag and drop fields from the left panel</p>
                <p className="text-sm">or click on a field type to add it</p>
              </div>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={form.fields.map((f) => f.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-3">
                    {form.fields.map((field) => (
                      <SortableField
                        key={field.id}
                        field={field}
                        isSelected={selectedField === field.id}
                        onSelect={() => setSelectedField(field.id)}
                        onRemove={() => removeField(field.id)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>
        </div>

        {/* Properties Panel */}
        <div className="lg:col-span-3">
          <FieldPropertiesPanel
            field={form.fields.find((f) => f.id === selectedField)}
            onUpdate={(updates) => updateField(selectedField, updates)}
          />
        </div>
      </div>
    </div>
  )
}

export default FormBuilder
