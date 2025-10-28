import * as yup from 'yup'

export const accountFormSchema = yup.object({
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
