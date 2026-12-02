import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import FormBuilder from './pages/FormBuilder'
import PublicForm from './pages/PublicForm'
import Responses from './pages/Responses'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="builder/:id" element={<FormBuilder />} />
        <Route path="builder" element={<FormBuilder />} />
        <Route path="responses/:formId" element={<Responses />} />
      </Route>
      <Route path="/form/:uniqueUrl" element={<PublicForm />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
