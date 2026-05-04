import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [page, setPage] = useState(0)
  const itemsPerPage = 4

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=100')
      .then(res => res.json())
      .then(data => setProducts(data.products))
  }, [])

  const startIndex = page * itemsPerPage
  const selectedItems = products.slice(startIndex, startIndex + itemsPerPage)

  const totalPages = Math.ceil(products.length / itemsPerPage)

  return (
    <div>
      <h1>Product Gallery</h1>

      <div>
        {selectedItems.map((item) => (
          <div key={item.id} style={{ marginBottom: '20px' }}>
            <img src={item.thumbnail} alt={item.title} width="200" />
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 0}
      >
        Previous
      </button>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page >= totalPages - 1}
      >
        Next
      </button>
    </div>
  )
}

export default App