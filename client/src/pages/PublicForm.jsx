import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { FileText, CheckCircle } from 'lucide-react'
import { formAPI, responseAPI } from '../services/api'
import toast from 'react-hot-toast'
import FormField from '../components/FormField'

const PublicForm = () => {
  const { uniqueUrl } = useParams()
  const [form, setForm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [answers, setAnswers] = useState({})
  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchForm()
  }, [uniqueUrl])

  const fetchForm = async () => {
    try {
      const response = await formAPI.getByUrl(uniqueUrl)
      setForm(response.data)
    } catch (error) {
      toast.error('Form not found')
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const newErrors = {}
    form.fields.forEach((field) => {
      if (field.required) {
        const value = answers[field.id]
        if (!value || (Array.isArray(value) && value.length === 0) || value === '') {
          newErrors[field.id] = 'This field is required'
        }
      }
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Please fill in all required fields')
      return
    }

    setSubmitting(true)
    try {
      await responseAPI.submit({
        formId: form._id,
        answers,
      })
      setSubmitted(true)
      toast.success('Form submitted successfully!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit form')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!form) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex justify-center items-center">
        <div className="text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Form Not Found</h1>
          <p className="text-gray-600">The form you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  if (!form.isPublished) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex justify-center items-center">
        <div className="text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Form Not Available</h1>
          <p className="text-gray-600">This form is not currently published.</p>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex justify-center items-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center animate-fade-in">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h1>
          <p className="text-gray-600">Your response has been submitted successfully.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 animate-slide-up">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">{form.title}</h1>
            {form.description && (
              <p className="text-gray-600 text-lg">{form.description}</p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {form.fields.map((field) => (
              <FormField
                key={field.id}
                field={field}
                value={answers[field.id]}
                onChange={(value) => {
                  setAnswers({ ...answers, [field.id]: value })
                  if (errors[field.id]) {
                    setErrors({ ...errors, [field.id]: null })
                  }
                }}
                error={errors[field.id]}
              />
            ))}

            <div className="pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Powered by Dynamic Form Builder</p>
        </div>
      </div>
    </div>
  )
}

export default PublicForm
