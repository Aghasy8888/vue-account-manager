import { defineStore } from 'pinia'
import { nanoid } from 'nanoid'
import type { StoredAccount, Account } from '@/types'

export const useAccountStore = defineStore('account', {
  state: () => ({
    accounts: [] as StoredAccount[],
  }),

  actions: {
    addAccount() {
      const newAccount: StoredAccount = {
        id: nanoid(),
        labels: [],
        accountType: 'Локальная',
        login: '',
        password: '',
      }
      this.accounts.push(newAccount)
    },

    updateAccount(id: string, data: Partial<Account>) {
      const index = this.accounts.findIndex((a) => a.id === id)
      if (index !== -1 && this.accounts[index]) {
        const account = this.accounts[index]

        if (data.labels !== undefined) {
          const labels = this.parseLabels(data.labels)
          account.labels = labels
        }

        if (data.accountType !== undefined) {
          account.accountType = data.accountType
          if (data.accountType === 'LDAP') {
            account.password = null
          }
        }
        if (data.login !== undefined) {
          account.login = data.login
        }
        if (data.password !== undefined) {
          account.password = data.password
        }
      }
    },

    deleteAccount(id: string) {
      this.accounts = this.accounts.filter((a) => a.id !== id)
    },

    cleanupInvalidAccounts() {
      this.accounts = this.accounts.filter((account) => {
        const hasLogin = account.login && account.login.trim().length > 0
        const hasValidPassword =
          account.accountType === 'LDAP' || (account.password && account.password.trim().length > 0)
        return hasLogin && hasValidPassword
      })
    },

    parseLabels(labels: string): Array<{ text: string }> {
      if (!labels || labels.trim() === '') {
        return []
      }

      return labels
        .split(';')
        .map((label) => label.trim())
        .filter((label) => label.length > 0)
        .map((label) => ({ text: label }))
    },
  },

  persist: true,
})
