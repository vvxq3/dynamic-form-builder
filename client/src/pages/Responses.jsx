import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Trash2 } from 'lucide-react'
import { responseAPI, formAPI } from '../services/api'
import toast from 'react-hot-toast'
import { formatDate } from '../lib/utils'

const Responses = () => {
  const { formId } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)
  const [responses, setResponses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchResponses()
  }, [formId])

  const fetchResponses = async () => {
    try {
      const response = await responseAPI.getByFormId(formId)
      setForm(response.data.form)
      setResponses(response.data.responses)
    } catch (error) {
      toast.error('Failed to fetch responses')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteResponse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this response?')) return

    try {
      await responseAPI.delete(id)
      toast.success('Response deleted!')
      fetchResponses()
    } catch (error) {
      toast.error('Failed to delete response')
    }
  }

  const exportToCSV = () => {
    if (responses.length === 0) {
      toast.error('No responses to export')
      return
    }

    // Create CSV headers
    const headers = ['Submitted At', ...form.fields.map((f) => f.label)]
    
    // Create CSV rows
    const rows = responses.map((response) => {
      const row = [formatDate(response.submittedAt)]
      form.fields.forEach((field) => {
        const value = response.answers[field.id]
        if (Array.isArray(value)) {
          row.push(value.join(', '))
        } else {
          row.push(value || '')
        }
      })
      return row
    })

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n')

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${form.title.replace(/\s+/g, '_')}_responses.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    toast.success('CSV exported successfully!')
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{form?.title}</h1>
          <p className="text-gray-600 mt-1">
            {responses.length} {responses.length === 1 ? 'response' : 'responses'}
          </p>
        </div>
        <button
          onClick={exportToCSV}
          disabled={responses.length === 0}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {responses.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-gray-500 text-lg">No responses yet</p>
          <p className="text-gray-400 mt-2">
            Responses will appear here once users submit the form
          </p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted At
                  </th>
                  {form.fields.map((field) => (
                    <th
                      key={field.id}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {field.label}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {responses.map((response) => (
                  <tr key={response._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(response.submittedAt)}
                    </td>
                    {form.fields.map((field) => (
                      <td
                        key={field.id}
                        className="px-6 py-4 text-sm text-gray-900"
                      >
                        {Array.isArray(response.answers[field.id])
                          ? response.answers[field.id].join(', ')
                          : response.answers[field.id] || '-'}
                      </td>
                    ))}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <button
                        onClick={() => handleDeleteResponse(response._id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default Responses
