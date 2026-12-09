import { useCart } from "../CartContext";

function Cart() {
  const { products, cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cartItems.length > 0 ? 10 : 0;
  const tax = subtotal * 0.1;
  const grandTotal = subtotal + shipping + tax;

  return (
    <div className="cart-page">
      <header className="cart-header">
        <h1>Shopping Cart</h1>
        <p>Choose products and manage your order with ease.</p>
      </header>

      <div className="cart-layout">
        <section className="product-list">
          <h2>Products</h2>
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div>
                <h3>{product.name}</h3>
                <p>${product.price}</p>
              </div>
              <button type="button" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </section>

        <aside className="cart-summary">
          <h2>Your Cart</h2>
          {cartItems.length === 0 ? (
            <p className="empty">Your cart is empty right now.</p>
          ) : (
            <>
              <ul className="cart-items">
                {cartItems.map((item) => (
                  <li key={item.id} className="cart-item">
                    <div className="grand-total">
                      <span>{item.name}</span>
                      <span>{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <div className="cart-controls">
                      <button type="button" onClick={() => decreaseQuantity(item.id)}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => increaseQuantity(item.id)}>
                        +
                      </button>
                    </div>
                    <button type="button" className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>

              <div className="totals">
                <div>
                  <span>Subtotal</span>
                  <span>{subtotal.toFixed(2)}</span>
                </div>
                <div>
                  <span>Shipping</span>
                  <span>{shipping.toFixed(2)}</span>
                </div>
                <div>
                  <span>Tax</span>
                  <span>{tax.toFixed(2)}</span>
                </div>
                <div className="grand-total">
                  <span>Total</span>
                  <span>{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button type="button" className="clear-btn" onClick={clearCart}>
                Clear Cart
              </button>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export default Cart;