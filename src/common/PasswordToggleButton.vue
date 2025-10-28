<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'

interface Props {
  modelValue: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const toggleVisibility = () => {
  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <Button
    type="button"
    :icon="modelValue ? 'pi pi-eye-slash' : 'pi pi-eye'"
    severity="secondary"
    text
    rounded
    size="small"
    @click="toggleVisibility"
    class="!absolute !right-2 !top-1/2 !transform !-translate-y-1/2 !p-1 !h-6 !w-6 !min-w-0"
  />
</template>
