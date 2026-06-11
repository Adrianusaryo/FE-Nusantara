import environment from "@/config/environment"
import transactionServices from "@/services/transaction"
import { useCartStore } from "@/stores/cart.store"
import type { ICart } from "@/types/Cart"
import Swal from "sweetalert2"
import { computed, ref, type Ref } from "vue"

declare global {
  interface Window {
    snap: IMidtransSnap
  }
}

export const usePayment = () => {
  const table_number = ref(1)
  const name = ref('')
  const email = ref('')
  const notes = ref('')

  const cartStore = useCartStore()

  const handleRemoveItem = (id: number) => {
    cartStore.removeItem(id)
  }

  const handleIncreaseItem = (id: number, qty: number) => {
    cartStore.updateItemQty(id, qty + 1)
  }

  const handleDecreaseItem = (id: number, qty: number) => {
    qty <= 1 ? cartStore.removeItem(id) : cartStore.updateItemQty(id, qty - 1)
  }

  const allItems = computed(() => cartStore.CartItems)

  const totalPrice = computed(() => {
    return cartStore.CartItems.reduce((sum, item) => sum + item.qty * item.price, 0)
  })

  const handleClear = () => {
    ; ((notes.value = ''), (table_number.value = 0))
  }

  const handlePayment = async () => {
    try {
      const itemsFormated = allItems.value.map((item) => {
        return {
          id: item.id,
          price: item.price,
          quantity: item.qty,
          name: item.food_name,
        }
      })

      const payload = {
        table_number: table_number.value,
        total: totalPrice.value,
        name: name.value,
        email: email.value,
        items: itemsFormated,
      }

      const response = await transactionServices.payment(payload)
      const token = response.data.data.snap_token
      window.snap.pay(token, {
        onSuccess: async (result: any) => {
          try {
            const now = new Date()
            const order_date = now.toISOString().split('T')[0] as string
            const order_time = now.toTimeString().split(' ')[0] as string
            const transaction_payload = {
              table_number: table_number.value,
              order_date: order_date,
              order_time: order_time,
              status: 'confirmed',
              transaction_id: result.transaction_id,
              total: totalPrice.value,
              notes: notes.value || 'tidak ada catatan',
              transaction_details: allItems.value.map((item) => ({
                transaction_id: result.transaction_id,
                menu_id: item.id,
                quantity: item.qty,
                price: item.price,
                total_price: totalPrice.value,
              })),
            }

            await transactionServices.transaction(transaction_payload)
            cartStore.clearCart()
            handleClear()
          } catch (error) { }
          Swal.fire({
            title: 'Pesanan Diterima',
            text: 'Sajian sedang diracik khusus untuk Raja Jawa.',
            icon: 'success',
            iconColor: '#8d6e63',
            background: '#fdfaf5',
            timer: 2500,
            timerProgressBar: true,
            customClass: {
              title: 'swal-title-nusantara',
              htmlContainer: 'swal-text-nusantara',
              popup: 'swal-popup-nusantara',
            },
          })
        },
        onPending: function (result: any) {
          alert('Ditunggu pembayarannya ya!')
          console.log(result)
        },
        onError: function (result: any) {
          alert('Waduh, ada masalah pas bayar.')
          console.log(result)
        },
      })
    } catch (error) { }
  }

  const initUserData = () => {
    name.value = sessionStorage.getItem('Username') ?? ''
    email.value = sessionStorage.getItem('Email') ?? ''
  }

  const loadMidtransScript = () => {
    const scriptUrl = environment.MIDTRANS_SNAP_URL
    if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
      const script = document.createElement('script')
      script.src = scriptUrl
      script.setAttribute('data-client-key', environment.MIDTRANS_CLIENT_KEY) // Gunakan dari config
      script.async = true
      document.head.appendChild(script)
    }
  }
  return { handleRemoveItem, handleIncreaseItem, handleDecreaseItem, totalPrice, handleClear, handlePayment, allItems, initUserData, loadMidtransScript, name, table_number, notes, email }
}
