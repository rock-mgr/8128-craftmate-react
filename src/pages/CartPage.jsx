import { useCart } from '../state/CartStore.jsx'

export default function CartPage() {
  const { cart, changeQuantity, removeFromCart } = useCart()
  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)

  return <>
    <p className="eyebrow">MATERIALS CART</p>
    <h1>Your selected materials</h1>
    {!cart.length ? <p>Your cart is empty. Add a product from Craft ideas.</p> : <>
      <section className="cart-list" aria-label="Cart items">
        {cart.map(item => <article className="cart-item" key={item.id}>
          <div><h2>{item.name}</h2><p>S${Number(item.price).toFixed(2)} each</p></div>
          <label>Quantity
            <input type="number" min="1" value={item.quantity} onChange={event => changeQuantity(item.id, Number(event.target.value))} />
          </label>
          <strong>S${(Number(item.price) * item.quantity).toFixed(2)}</strong>
          <button type="button" className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
        </article>)}
      </section>
      <p className="cart-total">Estimated total: <strong>S${total.toFixed(2)}</strong></p>
    </>}
  </>
}
