import { menuConfig } from "@/libs/item.constant"
import { computed, ref, watch, type Ref } from "vue"


export const usePagination = (filteredMenus: Ref<any[]>, activeTab: Ref<number>, searchQuery: Ref<string>) => {
  const scrollContainer = ref<HTMLElement | null>(null)
  const currentPage = ref(1)
  const itemsPerPage = menuConfig.itemsPerPage
  const scrollStep = menuConfig.scrollStep

  const totalPages = computed(() => Math.ceil(filteredMenus.value.length / itemsPerPage))
  const paginatedMenus = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage
    return filteredMenus.value.slice(start, start + itemsPerPage)
  })

  watch([searchQuery, activeTab], () => {
    currentPage.value = 1
  })

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainer.value) {
      scrollContainer.value.scrollBy({
        left: direction === 'left' ? -scrollStep : scrollStep,
        behavior: 'smooth'
      })
    }
  }
  return { totalPages, paginatedMenus, scroll, scrollContainer, currentPage, itemsPerPage, scrollStep }
}
