import './App.css'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import { CandidateListPage } from './pages/CandidateListPage'
import { CandidateDetailPage } from './pages/CandidateDetailPage'
import { CandidateFormPage } from './pages/CandidateFormPage'

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <header className="header">
          <h1>Election Candidates</h1>
          <nav>
            <Link to="/candidates">List</Link> |{' '}
            <Link to="/candidates/new">Add</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/candidates" replace />} />
            <Route path="/candidates" element={<CandidateListPage />} />
            <Route path="/candidates/new" element={<CandidateFormPage mode="create" />} />
            <Route path="/candidates/:id" element={<CandidateDetailPage />} />
            <Route path="/candidates/:id/edit" element={<CandidateFormPage mode="edit" />} />
            <Route path="*" element={<div>Not Found</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
