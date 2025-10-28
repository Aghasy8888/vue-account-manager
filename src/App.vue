<script setup lang="ts">
import { computed } from 'vue'
import { useAccountStore } from '@/stores/account'
import { AccountForm } from '@/components'
import Button from 'primevue/button'
import Message from 'primevue/message'
import { useScreenSize } from './composables/useScreenSize'

const accountStore = useAccountStore()
const { width } = useScreenSize()
const addAccountButtonLabel = computed(() => (width.value < 600 ? '' : 'Добавить'))

const handleAddAccount = () => {
  accountStore.addAccount()
}
</script>

<template>
  <div class="container mx-auto py-8 px-4">
    <header class="mb-8 flex items-center justify-between">
      <h1 class="pr-2 text-xl md:text-3xl font-bold text-gray-800">Управление учетными записями</h1>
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
    </header>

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
          :account="account"
        />
      </div>
    </div>
  </div>
</template>

<style>
.no-after::after {
  content: none !important;
}
</style>
