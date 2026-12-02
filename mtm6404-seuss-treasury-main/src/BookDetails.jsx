import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function BookDetails() {
  const { id } = useParams()
  const [book, setBook] = useState(null)

  useEffect(() => {
    fetch(`https://seussology.info/api/books/${id}`)
      .then(response => response.json())
      .then(data => setBook(data))
      .catch(error => console.log(error))
  }, [id])

  if (!book) return <p>Loading book...</p>

  return (
    <div className="book-details">
      <Link to="/">← Back to Books</Link>
      <h1>{book.title}</h1>
      <img src={book.image} alt={book.title} />
      <p>{book.description}</p>
    </div>
  )
}

export default BookDetails