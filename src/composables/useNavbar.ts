import { useCartStore } from "@/stores/cart.store"
import { computed, ref } from "vue"
import { useRouter } from "vue-router"

export const useNavbar = () => {

  const router = useRouter()
  const cartStore = useCartStore()
  const token = ref(sessionStorage.getItem('AccessToken'))
  const isMenuOpen = ref(false)

  const isLoggedIn = computed(() => {
    return !!token.value
  })

  const totalItems = computed(() => {
    return cartStore.CartItems.reduce((sum, item) => sum + item.qty, 0)
  })

  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
  }

  const handleAuth = () => {
    isMenuOpen.value = false
    if (isLoggedIn.value) {
      sessionStorage.clear()
      cartStore.clearCart()
      router.push('/login')
    } else {
      router.push('/login')
    }
  }

  return { isLoggedIn, totalItems, toggleMenu, handleAuth, isMenuOpen }
}
