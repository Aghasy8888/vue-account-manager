<script setup lang="ts">
import { computed } from 'vue'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { useAccountStore } from '@/stores/account'
import type { StoredAccount, AccountType } from '@/types'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import Button from 'primevue/button'

interface Props {
  account: StoredAccount
}

const props = defineProps<Props>()
const accountStore = useAccountStore()

const getLabelsString = () => {
  return props.account.labels.map((l) => l.text).join('; ')
}

const initialLabels = getLabelsString()

const schema = yup.object({
  labels: yup.string().max(50, 'Метка не должна превышать 50 символов'),
  accountType: yup.string().required('Тип записи обязателен'),
  login: yup
    .string()
    .required('Логин обязателен')
    .max(100, 'Логин не должен превышать 100 символов'),
  password: yup.string().when('accountType', {
    is: (value: string) => value === 'Локальная',
    then: (schema) =>
      schema.required('Пароль обязателен').max(100, 'Пароль не должен превышать 100 символов'),
    otherwise: (schema) => schema.nullable(),
  }),
})

const { handleSubmit } = useForm({
  validationSchema: schema,
  initialValues: {
    labels: initialLabels,
    accountType: props.account.accountType,
    login: props.account.login,
    password: props.account.password || '',
  },
})

const {
  value: labels,
  errorMessage: labelsError,
  handleBlur: labelsBlur,
} = useField<string>('labels')
const { value: accountType, errorMessage: accountTypeError } = useField<AccountType>('accountType')
const { value: login, errorMessage: loginError, handleBlur: loginBlur } = useField<string>('login')
const {
  value: password,
  errorMessage: passwordError,
  handleBlur: passwordBlur,
} = useField<string>('password')

const accountTypeOptions = [
  { label: 'Локальная', value: 'Локальная' },
  { label: 'LDAP', value: 'LDAP' },
]

const showPassword = computed(() => accountType.value === 'Локальная')

const updateAccount = handleSubmit(() => {
  accountStore.updateAccount(props.account.id, {
    labels: labels.value,
    accountType: accountType.value,
    login: login.value,
    password: accountType.value === 'Локальная' ? password.value : null,
  })
})

const handleLabelsBlur = () => {
  labelsBlur()
  updateAccount()
}

const handleLoginBlur = () => {
  loginBlur()
  updateAccount()
}

const handlePasswordBlur = () => {
  passwordBlur()
  updateAccount()
}

const onAccountTypeChange = () => {
  if (accountType.value === 'LDAP') {
    password.value = ''
  }
  updateAccount()
}

const handleDelete = () => {
  accountStore.deleteAccount(props.account.id)
}

const hasError = (error: string | undefined) => {
  return !!error
}
</script>

<template>
  <div class="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
    <div class="flex justify-between items-start mb-6">
      <h3 class="text-lg font-semibold text-gray-800">Учетная запись</h3>
      <Button
        @click="handleDelete"
        icon="pi pi-trash"
        label="Удалить"
        severity="danger"
        size="small"
        class="mt-2 flex items-center !gap-2"
      />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Label field -->
      <div class="flex flex-col gap-2">
        <label for="labels" class="block text-sm font-medium text-gray-700">
          Метка
          <span class="text-gray-500 text-xs ml-1">(необязательно)</span>
        </label>
        <InputText
          id="labels"
          v-model="labels"
          @blur="handleLabelsBlur"
          :invalid="hasError(labelsError)"
          placeholder="метка1; метка2"
          :maxlength="50"
          class="w-full"
        />
        <small v-if="labelsError" class="text-red-500">{{ labelsError }}</small>
      </div>

      <!-- Record Type field -->
      <div class="flex flex-col gap-2">
        <label for="accountType" class="block text-sm font-medium text-gray-700">
          Тип записи <span class="text-red-500">*</span>
        </label>
        <Dropdown
          id="accountType"
          v-model="accountType"
          :options="accountTypeOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Выберите тип"
          @change="onAccountTypeChange"
          :invalid="hasError(accountTypeError)"
        />
        <small v-if="accountTypeError" class="text-red-500">{{ accountTypeError }}</small>
      </div>

      <!-- Login field -->
      <div class="flex flex-col gap-2">
        <label for="login" class="block text-sm font-medium text-gray-700">
          Логин <span class="text-red-500">*</span>
        </label>
        <InputText
          id="login"
          v-model="login"
          @blur="handleLoginBlur"
          :invalid="hasError(loginError)"
          placeholder="Введите логин"
          :maxlength="100"
          class="w-full"
        />
        <small v-if="loginError" class="text-red-500">{{ loginError }}</small>
      </div>

      <!-- Password field -->
      <div v-if="showPassword" class="flex flex-col gap-2">
        <label for="password" class="block text-sm font-medium text-gray-700">
          Пароль <span class="text-red-500">*</span>
        </label>
        <InputText
          id="password"
          v-model="password"
          type="password"
          @blur="handlePasswordBlur"
          :invalid="hasError(passwordError)"
          placeholder="Введите пароль"
          :maxlength="100"
          class="w-full"
        />
        <small v-if="passwordError" class="text-red-500">{{ passwordError }}</small>
      </div>
    </div>
  </div>
</template>
