import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import CandidatesList from './pages/CandidatesList'
import CandidateDetail from './pages/CandidateDetail'

function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <nav className="container nav">
          <Link to="/" className="brand">Election</Link>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<CandidatesList />} />
          <Route path="/candidates/:id" element={<CandidateDetail />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Élection</div>
      </footer>
    </BrowserRouter>
  )
}

export default App
