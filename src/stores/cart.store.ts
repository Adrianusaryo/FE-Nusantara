import type { ICart } from '@/types/Cart'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore('cartStore', () => {
  const CartItems = ref<ICart[]>(JSON.parse(sessionStorage.getItem('CartItems') || '[]'))

  const addItem = (item: Omit<ICart, 'qty'>) => {
    const items = CartItems.value.find((i) => i.id === item.id)
    if (items) {
      items.qty += 1
    } else {
      CartItems.value.push({
        ...item,
        qty: 1,
      })
    }
    sessionStorage.setItem('CartItems', JSON.stringify(CartItems.value))
  }

  const removeItem = (id: number) => {
    const items = CartItems.value.findIndex((i) => i.id === id)
    if (items !== -1) {
      CartItems.value.splice(items, 1)
      sessionStorage.setItem('CartItems', JSON.stringify(CartItems.value))
    }
  }

  const updateItemQty = (id: number, qty: number) => {
    const item = CartItems.value.find((item) => item.id === id)
    if (item) item.qty = qty
  }

  const clearCart = () => {
    CartItems.value = []
    sessionStorage.removeItem('CartItems')
  }

  return {
    CartItems,
    addItem,
    updateItemQty,
    removeItem,
    clearCart,
  }
})
