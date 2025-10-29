<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useAccountStore } from '@/stores/account'
import { AccountForm } from '@/components'
import Button from 'primevue/button'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'
import { useScreenSize } from '@/composables/useScreenSize'
import { saveButtonText, addButtonText } from '@/constants'

const accountStore = useAccountStore()
const { width } = useScreenSize()
const toast = useToast()
const accountFormRefs = ref<InstanceType<typeof AccountForm>[]>([])
const justSaved = ref(false)

const addAccountButtonLabel = computed(() => (width.value < 600 ? '' : addButtonText))
const saveButtonLabel = computed(() => (width.value < 600 ? '' : saveButtonText))

const hasInvalidAccounts = computed(() => {
  return accountFormRefs.value.some((form) => form && form.hasErrors)
})

const hasTouchedFields = computed(() => {
  return accountFormRefs.value.some((form) => form && form.isTouched)
})

watch(hasTouchedFields, (newValue) => {
  if (newValue) {
    justSaved.value = false
  }
})

const setAccountFormRef = (el: any) => {
  if (el) {
    accountFormRefs.value.push(el)
  }
}

watch(
  () => accountStore.accounts.length,
  () => {
    accountFormRefs.value = []
  },
)

const handleAddAccount = () => {
  accountStore.addAccount()
}

const handleSave = () => {
  accountFormRefs.value.forEach((form) => {
    if (form && form.triggerValidation) {
      form.triggerValidation()
    }
  })

  setTimeout(() => {
    const hasErrors = accountFormRefs.value.some((form) => form && form.hasErrors)

    if (hasErrors) {
      toast.add({
        severity: 'error',
        summary: 'Изменения сохранены частично',
        detail:
          'Некоторые поля содержат ошибки и не были сохранены. Пожалуйста, исправьте их и попробуйте снова.',
        life: 10000,
      })
    } else {
      toast.add({
        severity: 'success',
        summary: 'Изменения сохранены',
        detail: 'Все изменения были успешно сохранены',
        life: 5000,
      })
      justSaved.value = true

      accountFormRefs.value.forEach((form) => {
        if (form && form.resetTouched) {
          form.resetTouched()
        }
      })
    }
  }, 100)
}

defineExpose({
  setAccountFormRef,
})
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 dark:border-gray-700 border-gray-200 shadow-sm">
    <div class="container mx-auto py-4 px-4">
      <div class="flex items-center justify-between">
        <h1 class="dark:text-white pr-2 text-xl md:text-3xl font-bold text-gray-800">
          Управление учетными записями
        </h1>
        <div class="flex gap-2 items-center">
          <Button
            @click="handleSave"
            icon="pi pi-save"
            :label="saveButtonLabel"
            severity="info"
            :disabled="!hasTouchedFields || justSaved"
            :class="[
              '!items-center !justify-center !gap-2 !min-w-[2.5rem] !h-[2.5rem] !rounded-full !shadow-md !transition !duration-200 !ease-in-out !hover:shadow-lg !hover:!scale-105 !active:!scale-95 !sm:!px-4 !sm:!py-2',
              width < 600 ? 'no-after' : '!px-4',
              !hasTouchedFields || justSaved ? '!cursor-not-allowed' : '',
            ]"
          />
          <Button
            @click="handleAddAccount"
            icon="pi pi-plus"
            :label="addAccountButtonLabel"
            severity="success"
            :disabled="hasInvalidAccounts"
            :class="[
              '!items-center !justify-center !gap-2 !min-w-[2.5rem] !h-[2.5rem] !rounded-full !shadow-md !transition !duration-200 !ease-in-out !hover:shadow-lg !hover:!scale-105 !active:!scale-95 !sm:!px-4 !sm:!py-2',
              width < 600 ? 'no-after' : '!px-4',
              hasInvalidAccounts ? '!opacity-50 !cursor-not-allowed' : '',
            ]"
          />
        </div>
      </div>
    </div>
    <Toast />
  </header>
</template>

<style>
.no-after::after {
  content: none !important;
}
</style>
