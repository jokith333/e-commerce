import ProductList from '../components/ProductList'
import products from '../data/product'

function ProductPage({ addToCart }) {
  return (
    <section className="products-section">
      <h2>Products</h2>
      <p>Browse the items below and add your favorites to the cart.</p>
      <ProductList products={products} addToCart={addToCart} />
    </section>
  )
}

export default ProductPage
