<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAccountStore } from '@/stores/account'
import { AccountForm, Header } from '@/components'
import Message from 'primevue/message'

const accountStore = useAccountStore()
const headerRef = ref<InstanceType<typeof Header> | null>(null)

const setAccountFormRef = (el: any) => {
  if (el && headerRef.value) {
    headerRef.value.setAccountFormRef(el)
  }
}

onMounted(() => {
  accountStore.cleanupInvalidAccounts()
})
</script>

<template>
  <div class="container mx-auto py-8 px-4 pt-24">
    <Header ref="headerRef" />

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
        class="grid gap-6 justify-center mx-auto [grid-template-columns:repeat(auto-fill,minmax(18rem,1fr))] sm:[grid-template-columns:repeat(auto-fill,minmax(24rem,1fr))]"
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
</template>
