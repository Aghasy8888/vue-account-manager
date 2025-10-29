<script setup lang="ts">
interface Props {
  id: string
  label: string
  required?: boolean
  optional?: boolean
  error?: string
}

withDefaults(defineProps<Props>(), {
  required: false,
  optional: false,
})
</script>

<template>
  <div class="flex flex-col gap-2">
    <label :for="id" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
      <span v-else-if="optional" class="text-gray-500 dark:text-gray-400 text-xs ml-1">(необязательно)</span>
    </label>
    <slot />
    <small v-if="error" class="text-red-500">{{ error }}</small>
  </div>
</template>
