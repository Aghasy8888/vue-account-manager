<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useAccountStore } from '@/stores/account'
import { AccountForm } from '@/components'
import Button from 'primevue/button'
import Message from 'primevue/message'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'
import { useScreenSize } from './composables/useScreenSize'

const accountStore = useAccountStore()
const { width } = useScreenSize()
const toast = useToast()
const accountFormRefs = ref<InstanceType<typeof AccountForm>[]>([])
const addAccountButtonLabel = computed(() => (width.value < 600 ? '' : 'Добавить'))
const saveButtonLabel = computed(() => (width.value < 600 ? '' : 'Сохранить'))

const setAccountFormRef = (el: any) => {
  if (el) {
    accountFormRefs.value.push(el)
  }
}

// Clear refs when accounts change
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
  // Trigger validation on all account forms
  accountFormRefs.value.forEach((form) => {
    if (form && form.triggerValidation) {
      form.triggerValidation()
    }
  })

  // Check validation status after a short delay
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
    }
  }, 100)
}
</script>

<template>
  <div class="container mx-auto py-8 px-4 pt-24">
    <div class="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div class="container mx-auto py-4 px-4">
        <header class="flex items-center justify-between">
          <h1 class="pr-2 text-xl md:text-3xl font-bold text-gray-800">
            Управление учетными записями
          </h1>
          <div class="flex gap-2 items-center">
            <Button
              @click="handleSave"
              icon="pi pi-save"
              :label="saveButtonLabel"
              severity="info"
              :class="[
                '!items-center !justify-center !gap-2 !min-w-[2.5rem] !h-[2.5rem] !rounded-full !shadow-md !transition !duration-200 !ease-in-out !hover:shadow-lg !hover:!scale-105 !active:!scale-95 !sm:!px-4 !sm:!py-2',
                width < 600 ? 'no-after' : '!px-4',
              ]"
            />
            <Button
              @click="handleAddAccount"
              icon="pi pi-plus"
              :label="addAccountButtonLabel"
              severity="success"
              :class="[
                '!items-center !justify-center !gap-2 !min-w-[2.5rem] !h-[2.5rem] !rounded-full !shadow-md !transition !duration-200 !ease-in-out !hover:shadow-lg !hover:!scale-105 !active:!scale-95 !sm:!px-4 !sm:!py-2',
                width < 600 ? 'no-after' : '!px-4',
              ]"
            />
          </div>
        </header>
      </div>
    </div>

    <div class="mb-6">
      <Message severity="info" class="p-3">
        <template #default>
          <div class="flex items-start gap-3 py-2">
            <i class="pi pi-info-circle text-xl text-blue-600"></i>
            <div>
              <p class="font-semibold mb-1 text-blue-900">Подсказка для поля "Метка"</p>
              <p class="text-sm text-blue-700">
                Введите текстовые метки через знак ; (например: "метка1; метка2")
              </p>
            </div>
          </div>
        </template>
      </Message>
    </div>

    <div v-if="accountStore.accounts.length === 0" class="text-center py-12">
      <i class="pi pi-inbox text-gray-400 text-6xl block mb-4"></i>
      <p class="text-gray-500 text-lg">Список учетных записей появится здесь</p>
    </div>

    <div v-else class="space-y-6">
      <p class="text-sm text-gray-600 mb-4">
        Количество учетных записей: {{ accountStore.accounts.length }}
      </p>
      <div
        class="grid gap-6 justify-center mx-auto [grid-template-columns:repeat(auto-fill,minmax(18rem,1fr))] sm:[grid-template-columns:repeat(auto-fill,minmax(22rem,1fr))]"
      >
        <AccountForm
          v-for="account in accountStore.accounts"
          :key="account.id"
          :ref="setAccountFormRef"
          :account="account"
        />
      </div>
    </div>
  </div>
  <Toast />
</template>

<style>
.no-after::after {
  content: none !important;
}

.p-toast-message {
  max-width: 20rem !important;
  background: #fff !important;
  border: none !important;
  border-radius: 4px !important;
  padding: 0.5rem !important;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25) !important; /* <-- black shadow */
}

.p-toast-summary {  
  font-size: 1.2rem !important;
  font-weight: 600 !important;
  color: #333 !important;
}

.p-toast-detail, .p-toast-summary {
  padding-left: 0.5rem !important;
}

@media (max-width: 370px) {
  .p-toast {    
    left: 50% !important;
    transform: translateX(-50%) !important;
    width: calc(100% - 2rem) !important; /* keeps some padding from edges */
    right: auto !important;
  }
}
</style>
