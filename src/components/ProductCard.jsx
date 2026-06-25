function ProductCard({ product, addToCart }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="product-footer">
        <span>${product.price}</span>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </article>
  )
}

export default ProductCard