import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AccountUser } from '../lib/api'

const AUTH_STORAGE_KEY = 'glucotwin.account'

function loadStoredAccount() {
  const rawAccount = window.localStorage.getItem(AUTH_STORAGE_KEY)

  if (!rawAccount) {
    return null
  }

  try {
    return JSON.parse(rawAccount) as AccountUser
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    return null
  }
}

type AuthState = {
  user: AccountUser | null
}

const initialState: AuthState = {
  user: loadStoredAccount(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAccount(state, action: PayloadAction<AccountUser>) {
      state.user = action.payload
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(action.payload))
    },
    clearAccount(state) {
      state.user = null
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    },
  },
})

export const { clearAccount, setAccount } = authSlice.actions
export const authReducer = authSlice.reducer
