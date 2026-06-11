import menuServices from "@/services/menu"
import type { IMenu } from "@/types/Menu"
import { computed, ref } from "vue"


export const useMenu = () => {

  const menus = ref<IMenu[]>([])
  const activeTab = ref(0)
  const searchQuery = ref('')
  const regions = ref<string[]>(['Nusantara'])
  const isLoading = ref(false)

  const getMenus = async () => {
    try {
      isLoading.value = true
      const [response] = await Promise.all([
        menuServices.menu(),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ])
      const dataMenus = response.data.data
      menus.value = dataMenus

      const categoryRegions = [...new Set(dataMenus.map((menu: IMenu) => menu.region))]
      regions.value = ['Nusantara', ...categoryRegions.sort()]
    } catch (error: any) {
      error.value = error.response.data.errors
    } finally {
      isLoading.value = false
    }
  }

  const filteredMenus = computed(() => {
    return menus.value.filter((m) => {
      const matchSearch = m.food_name.toLowerCase().includes(searchQuery.value.toLowerCase())
      const matchRegion = activeTab.value === 0 || m.region === regions.value[activeTab.value]
      return matchSearch && matchRegion
    })
  })

  const formatPrice = (v: number) => Number(v).toLocaleString('id-ID')

  return { menus, activeTab, searchQuery, regions, isLoading, getMenus, filteredMenus, formatPrice }
}
