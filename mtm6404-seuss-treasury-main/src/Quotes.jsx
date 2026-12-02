import { useEffect, useState } from 'react'

function Quotes() {
  const [quotes, setQuotes] = useState([])

  useEffect(() => {
    fetch('https://seussology.info/api/quotes/random/10')
      .then(response => response.json())
      .then(data => setQuotes(data))
      .catch(error => console.log(error))
  }, [])

  return (
    <div className="quotes-page">
      <h1>Dr. Seuss Quotes</h1>

      {quotes.map((quote, index) => (
        <div className="quote-card" key={index}>
          <p>{quote.text || quote.quote}</p>
        </div>
      ))}
    </div>
  )
}

export default Quotes