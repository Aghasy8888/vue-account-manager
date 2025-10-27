export interface Account {
  id: string
  labels?: string 
  accountType: 'LDAP' | 'Локальная' 
  login: string
  password: string | null 
}

export interface StoredAccount {
  id: string
  labels: Array<{ text: string }>
  accountType: 'LDAP' | 'Локальная'
  login: string
  password: string | null
}

export type AccountType = 'LDAP' | 'Локальная'

