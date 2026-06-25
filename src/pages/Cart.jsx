import React from 'react'

function Cart({ cart, setCart }) {
  const removeItem = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index))
  }

  const total = cart.reduce((s, item) => s + (item.price || 0), 0)

  return (
    <section className="cart-page">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item, idx) => (
              <li key={idx} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-copy">
                  <h3>{item.name}</h3>
                  <p className="price">${item.price}</p>
                </div>
                <div className="cart-actions">
                  <button onClick={() => removeItem(idx)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">Total: ${total.toFixed(2)}</div>
        </>
      )}
    </section>
  )
}

export default Cart
