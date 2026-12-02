import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Books from './Books'
import BookDetails from './BookDetails'
import Quotes from './Quotes'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Seuss Treasury</Link>
        <Link to="/">Books</Link>
        <Link to="/quotes">Quotes</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Books />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/quotes" element={<Quotes />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App