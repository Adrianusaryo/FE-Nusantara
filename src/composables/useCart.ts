import { useCartStore } from "@/stores/cart.store"
import type { IMenu } from "@/types/Menu"
import { Toast } from "bootstrap"
import { ref } from "vue"

export const useCart = () => {

  const cartStore = useCartStore()
  const toastMessage = ref('')
  const toastE1 = ref(<HTMLElement | null>null)
  const toastInstance = ref(<Toast | null>null)

  const initToast = () => {
    if (toastE1.value) {
      toastInstance.value = new Toast(toastE1.value)
    }
  }

  const addToCart = (menu: IMenu) => {
    cartStore.addItem({
      id: menu.id,
      food_name: menu.food_name,
      price: menu.price,
      desc: menu.description,
      food_origin: menu.region,
      image: menu.image
    })

    toastMessage.value = `${menu.food_name} ditambahkan ke dalam pesanan !`
    initToast()
    toastInstance.value?.show()
  }

  return { toastMessage, toastE1, toastInstance, addToCart, initToast }
}
