import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard.jsx'
import { useCart } from '../state/CartStore.jsx'

export default function CatalogPage() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    axios.get('/data/products.json')
      .then(response => setProducts(response.data))
      .catch(() => setError('Could not load the product catalogue.'))
  }, [])

  return <>
    <p className="eyebrow">CRAFT MATERIALS</p>
    <h1>Choose materials for your next project</h1>
    <p>Browse the catalogue and add materials to your cart.</p>
    {error && <p role="alert">{error}</p>}
    <section className="product-grid" aria-label="Product catalogue">
      {products.map(product => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}
    </section>
  </>
}
