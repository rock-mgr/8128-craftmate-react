export default function ProductCard({ product, onAdd }) {
  return <article className="product-card">
    <div className={'product-image-frame ' + (product.imagePosition || 'top-left')}>
      <img src={product.imageAsset} alt={product.name} />
    </div>
    <div className="product-copy">
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <strong>S${Number(product.price).toFixed(2)}</strong>
      <button type="button" onClick={() => onAdd(product)}>Add to cart</button>
    </div>
  </article>
}
