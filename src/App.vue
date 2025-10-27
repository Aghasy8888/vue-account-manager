<script setup lang="ts">
import { useAccountStore } from '@/stores/account'
import AccountForm from '@/components/AccountForm.vue'
import Button from 'primevue/button'
import Message from 'primevue/message'

const accountStore = useAccountStore()

const handleAddAccount = () => {
  accountStore.addAccount()
}
</script>

<template>
  <div class="container mx-auto py-8 px-4">
    <!-- Header with title and add button -->
    <header class="mb-8 flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-800">Управление учетными записями</h1>
      <Button @click="handleAddAccount" icon="pi pi-plus" label="Добавить" severity="success" />
    </header>

    <!-- Hint for label field -->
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

    <!-- Accounts list area -->
    <div v-if="accountStore.accounts.length === 0" class="text-center py-12">
      <i class="pi pi-inbox text-gray-400 text-6xl block mb-4"></i>
      <p class="text-gray-500 text-lg">Список учетных записей появится здесь</p>
    </div>

    <div v-else class="space-y-6">
      <p class="text-sm text-gray-600 mb-4">
        Количество учетных записей: {{ accountStore.accounts.length }}
      </p>
      <AccountForm v-for="account in accountStore.accounts" :key="account.id" :account="account" />
    </div>
  </div>
</template>
