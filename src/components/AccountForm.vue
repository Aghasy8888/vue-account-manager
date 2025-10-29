<script setup lang="ts">
import { computed, ref } from 'vue'
import { useForm, useField } from 'vee-validate'
import { useToast } from 'primevue/usetoast'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import Button from 'primevue/button'
import { getInputClasses, getLabelsString } from '@/utils'
import type { StoredAccount, AccountType } from '@/types'
import { InputWithLabel, PasswordToggleButton } from '@/common'
import { useScreenSize } from '@/composables/useScreenSize'
import { accountFormSchema } from '@/validation-schemas'
import { useAccountStore } from '@/stores/account'
import { accountTypeOptions } from '@/constants'

interface Props {
  account: StoredAccount
}

const props = defineProps<Props>()
const accountStore = useAccountStore()
const { width } = useScreenSize()
const toast = useToast()

const initialLabels = getLabelsString(props.account.labels)
const previousAccountType = ref<AccountType>(props.account.accountType)

const { handleSubmit, meta } = useForm({
  validationSchema: accountFormSchema,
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

const showPassword = computed(() => accountType.value === 'Локальная')
const isPasswordVisible = ref(false)
const deleteButtonLabel = computed(() => (width.value < 420 ? '' : 'Удалить'))
const touched = ref(false)

const updateAccount = handleSubmit(() => {
  if (meta.value.valid) {
    accountStore.updateAccount(props.account.id, {
      labels: labels.value,
      accountType: accountType.value,
      login: login.value,
      password: accountType.value === 'Локальная' ? password.value : null,
    })
  }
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
  const changedFromLocal = previousAccountType.value === 'Локальная'
  const changedToLDAP = accountType.value === 'LDAP'

  touched.value = true

  if (accountType.value === 'LDAP') {
    password.value = ''
  }

  updateAccount()

  if (changedFromLocal && changedToLDAP) {
    setTimeout(() => {
      if (meta.value.valid) {
        toast.add({
          severity: 'success',
          summary: 'Изменение сохранено',
          detail: 'Тип учётной записи успешно сохранён',
          life: 5000,
        })
        resetTouched()
      }
    }, 100)
  }

  previousAccountType.value = accountType.value
}

const handleDelete = () => {
  accountStore.deleteAccount(props.account.id)
}

const resetTouched = () => {
  touched.value = false
}

const markTouched = () => {
  touched.value = true
}

defineExpose({
  isValid: computed(() => meta.value.valid),
  hasErrors: computed(() => !meta.value.valid),
  isTouched: computed(() => touched.value),
  triggerValidation: () => {
    labelsBlur()
    loginBlur()
    passwordBlur()
  },
  resetTouched,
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
          @input="markTouched"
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
          @input="markTouched"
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
        <div class="relative">
          <InputText
            :id="`password-${account.id}`"
            v-model="password"
            :type="isPasswordVisible ? 'text' : 'password'"
            @input="markTouched"
            @blur="handlePasswordBlur"
            :invalid="!!passwordError"
            placeholder="Введите пароль"
            :maxlength="100"
            :class="getInputClasses(!!passwordError)"
          />
          <PasswordToggleButton v-model="isPasswordVisible" />
        </div>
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
