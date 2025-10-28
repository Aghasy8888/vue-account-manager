import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

export function useScreenSize() {
  const width = ref(window.innerWidth)
  const update = () => (width.value = window.innerWidth)

  onMounted(() => window.addEventListener('resize', update))
  onBeforeUnmount(() => window.removeEventListener('resize', update))

  const isMobile = computed(() => width.value < 640)
  const isTablet = computed(() => width.value >= 640 && width.value < 1024)
  const isDesktop = computed(() => width.value >= 1024)

  return { width, isMobile, isTablet, isDesktop }
}
