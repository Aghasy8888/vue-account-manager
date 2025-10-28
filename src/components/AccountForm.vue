<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { useAccountStore } from '@/stores/account'
import { getInputClasses } from '@/utils'
import type { StoredAccount, AccountType } from '@/types'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import Button from 'primevue/button'
import { InputWithLabel } from '@/common'
import { useScreenSize } from '@/composables/useScreenSize'

interface Props {
  account: StoredAccount
}

const props = defineProps<Props>()
const accountStore = useAccountStore()
const { width } = useScreenSize()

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

const { handleSubmit, meta } = useForm({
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
} = useField<string>('labels', undefined, { validateOnValueUpdate: false })

const { value: accountType } = useField<AccountType>('accountType', undefined, {
  validateOnValueUpdate: false,
})

const {
  value: login,
  errorMessage: loginError,
  handleBlur: loginBlur,
} = useField<string>('login', undefined, { validateOnValueUpdate: false })

const {
  value: password,
  errorMessage: passwordError,
  handleBlur: passwordBlur,
} = useField<string>('password', undefined, { validateOnValueUpdate: false })

const accountTypeOptions = [
  { label: 'Локальная', value: 'Локальная' },
  { label: 'LDAP', value: 'LDAP' },
]

const showPassword = computed(() => accountType.value === 'Локальная')
const deleteButtonLabel = computed(() => (width.value < 420 ? '' : 'Удалить'))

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

// Expose validation state and methods to parent
defineExpose({
  isValid: computed(() => meta.value.valid),
  hasErrors: computed(() => !meta.value.valid),
  triggerValidation: () => {
    labelsBlur()
    loginBlur()
    passwordBlur()
  },
})
</script>

<template>
  <div class="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
    <div class="flex justify-between items-center mb-6">
      <h3 class="text-lg font-semibold text-gray-800">Учетная запись</h3>
      <Button
        @click="handleDelete"
        icon="pi pi-trash"
        :label="deleteButtonLabel"
        severity="danger"
        size="small"
        class="flex items-center !gap-2"
      />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Label field -->
      <InputWithLabel :id="`labels-${account.id}`" label="Метка" optional :error="labelsError">
        <InputText
          :id="`labels-${account.id}`"
          v-model="labels"
          @blur="handleLabelsBlur"
          placeholder="метка1; метка2"
          :maxlength="50"
          class="w-full !rounded-md !border !px-3 !py-2 !outline-none focus:!ring-1 focus:!ring-blue-500"
        />
      </InputWithLabel>

      <!-- Record Type field -->
      <div class="flex flex-col gap-2">
        <label :for="`accountType-${account.id}`" class="block text-sm font-medium text-gray-700">
          Тип записи <span class="text-red-500">*</span>
        </label>
        <Dropdown
          :id="`accountType-${account.id}`"
          v-model="accountType"
          :options="accountTypeOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Выберите тип"
          @change="onAccountTypeChange"
        />
      </div>

      <!-- Login field -->
      <InputWithLabel :id="`login-${account.id}`" label="Логин" required :error="loginError">
        <InputText
          :id="`login-${account.id}`"
          v-model="login"
          @blur="handleLoginBlur"
          :invalid="!!loginError"
          placeholder="Введите логин"
          :maxlength="100"
          :class="getInputClasses(!!loginError)"
        />
      </InputWithLabel>

      <!-- Password field -->
      <InputWithLabel
        v-if="showPassword"
        :id="`password-${account.id}`"
        label="Пароль"
        required
        :error="passwordError"
      >
        <InputText
          :id="`password-${account.id}`"
          v-model="password"
          type="password"
          @blur="handlePasswordBlur"
          :invalid="!!passwordError"
          placeholder="Введите пароль"
          :maxlength="100"
          :class="getInputClasses(!!passwordError)"
        />
      </InputWithLabel>
    </div>
  </div>
</template>

<style>
.p-select-overlay {
  background: #fff !important;
  border: 1px solid #ccc !important;
  border-radius: 4px !important;
  padding: 0.5rem !important;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25) !important; /* <-- black shadow */
}
</style>
