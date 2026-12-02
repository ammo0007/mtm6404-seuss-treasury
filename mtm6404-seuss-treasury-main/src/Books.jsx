
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Books() {
  const [books, setBooks] = useState([])

  useEffect(() => {
    fetch('https://seussology.info/api/books')
      .then(response => response.json())
      .then(data => setBooks(data))
      .catch(error => console.log(error))
  }, [])

  return (
    <div className="books-page">
      <h1>Seuss Treasury</h1>
      <h2>Explore Dr. Seuss Books</h2>

      <div className="books-container">
        {books.map(book => (
          <div className="book-card" key={book.id}>
            <Link to={`/books/${book.id}`}>
              <img src={book.image} alt={book.title} />
              <h3>{book.title}</h3>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Books
