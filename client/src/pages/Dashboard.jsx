import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, FileText, Trash2, Edit, ExternalLink, BarChart3 } from 'lucide-react'
import { formAPI } from '../services/api'
import toast from 'react-hot-toast'
import { formatDate } from '../lib/utils'

const Dashboard = () => {
  const [forms, setForms] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchForms()
  }, [])

  const fetchForms = async () => {
    try {
      const response = await formAPI.getAll()
      setForms(response.data)
    } catch (error) {
      toast.error('Failed to fetch forms')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateForm = async () => {
    try {
      const response = await formAPI.create({
        title: 'Untitled Form',
        description: '',
        fields: [],
      })
      toast.success('Form created!')
      navigate(`/builder/${response.data._id}`)
    } catch (error) {
      toast.error('Failed to create form')
    }
  }

  const handleDeleteForm = async (id, e) => {
    e.preventDefault()
    if (!window.confirm('Are you sure you want to delete this form?')) return

    try {
      await formAPI.delete(id)
      toast.success('Form deleted!')
      fetchForms()
    } catch (error) {
      toast.error('Failed to delete form')
    }
  }

  const copyFormUrl = (uniqueUrl, e) => {
    e.preventDefault()
    const url = `${window.location.origin}/form/${uniqueUrl}`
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

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Forms</h1>
          <p className="text-gray-600 mt-1">Create and manage your dynamic forms</p>
        </div>
        <button
          onClick={handleCreateForm}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Create Form</span>
        </button>
      </div>

      {forms.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No forms yet
          </h3>
          <p className="text-gray-500 mb-6">
            Get started by creating your first form
          </p>
          <button onClick={handleCreateForm} className="btn-primary">
            Create Your First Form
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form) => (
            <Link
              key={form._id}
              to={`/builder/${form._id}`}
              className="card hover:shadow-lg transition-all duration-200 group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {form.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {form.description || 'No description'}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      navigate(`/builder/${form._id}`)
                    }}
                    className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => handleDeleteForm(form._id, e)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Fields:</span>
                  <span className="font-medium text-gray-900">
                    {form.fields?.length || 0}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Status:</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      form.isPublished
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {form.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>

                <div className="text-sm text-gray-500">
                  Created: {formatDate(form.createdAt)}
                </div>

                <div className="pt-3 border-t border-gray-200 flex space-x-2">
                  <button
                    onClick={(e) => copyFormUrl(form.uniqueUrl, e)}
                    className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-1"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Copy Link</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      navigate(`/responses/${form._id}`)
                    }}
                    className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-1"
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span>Responses</span>
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard
