<script setup lang="ts">
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'

interface Props {
  visible: boolean
  accountLogin?: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  confirm: []
  cancel: []
}>()

const handleConfirm = () => {
  emit('confirm')
  emit('update:visible', false)
}

const handleCancel = () => {
  emit('cancel')
  emit('update:visible', false)
}
</script>

<template>
  <Dialog
    :visible="visible"
    modal
    :style="{ width: '25rem' }"
    :closable="true"
    @update:visible="emit('update:visible', $event)"
  >
    <template #header>
      <span class="text-lg font-semibold">Подтверждение удаления</span>
    </template>

    <p class="m-0">
      Вы уверены, что хотите удалить эту учётную запись?
      <span v-if="accountLogin" class="font-semibold"> ({{ accountLogin }})</span>
    </p>

    <template #footer>
      <div class="flex justify-end gap-2">
        <Button label="Отмена" severity="secondary" @click="handleCancel" />
        <Button label="Удалить" icon="pi pi-trash" severity="danger" @click="handleConfirm" />
      </div>
    </template>
  </Dialog>
</template>
