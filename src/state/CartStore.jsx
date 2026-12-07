import { atom, useAtom } from 'jotai'

const cartAtom = atom([])

export function useCart() {
  const [cart, setCart] = useAtom(cartAtom)

  // Adds the product to the array, or updates its quantity if it’s already there
  function addToCart(product) {
    setCart(currentCart => {
      const existing = currentCart.find(item => item.id === product.id)
      if (existing) {
        return currentCart.map(item => item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
      }
      return [...currentCart, { ...product, quantity: 1 }]
    })
  }

  // Updates a cart item's quantity without mutating the existing cart array.
  function changeQuantity(productId, quantity) {
    if (quantity < 1) return
    setCart(currentCart => currentCart.map(item => item.id === productId
      ? { ...item, quantity }
      : item))
  }

  // Removes a product from the cart by returning a new array without that item.
  function removeFromCart(productId) {
    setCart(currentCart => currentCart.filter(item => item.id !== productId))
  }

  return { cart, addToCart, changeQuantity, removeFromCart }
}
