import { useEffect, useState } from 'react'
import { store } from '../store'
import { setAccount } from '../store/authSlice'
import { useAppSelector } from '../store/hooks'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'
const AUTH_TOKEN_STORAGE_KEY = 'glucotwin.token'

export type AccountUser = {
  id: string
  fullName: string
  email: string
  username: string
  initials: string
  phone: string
  bio: string
  subtitle: string
  role?: string
  dateOfBirth?: string | null
  diabetesType?: string
  managementType?: 'pump' | 'injections' | 'unknown'
  glucoseUnit?: 'mmol/L' | 'mg/dL'
  targetGlucoseMin?: number
  targetGlucoseMax?: number
  carbRatio?: number
  correctionFactor?: number
  insulinSensitivity?: number
  basalProfile?: Array<{ startTime: string; rate: number }>
}

type ApiState<T> = {
  data: T | null
  error: string | null
  loading: boolean
}

type AuthPayload = {
  user: AccountUser
  token: string
}

export function getStoredToken() {
  return window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
}

export function storeToken(token: string) {
  window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token)
}

export function clearToken() {
  window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
}

export async function apiRequest<T>(path: string, options: RequestInit = {}) {
  const token = getStoredToken()
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(typeof payload.error === 'string' ? payload.error : `Request failed with ${response.status}`)
  }

  return payload as T
}

export function useApiData<T>(path: string) {
  const [state, setState] = useState<ApiState<T>>({ data: null, error: null, loading: true })

  useEffect(() => {
    let active = true

    async function load() {
      setState({ data: null, error: null, loading: true })
      try {
        const data = await apiRequest<T>(path)
        if (active) setState({ data, error: null, loading: false })
      } catch (error) {
        if (active) {
          setState({ data: null, error: error instanceof Error ? error.message : 'Could not load data', loading: false })
        }
      }
    }

    load()

    return () => {
      active = false
    }
  }, [path])

  return state
}

export function getStoredAccount() {
  return store.getState().auth.user
}

export function storeAccount(user: AccountUser) {
  store.dispatch(setAccount(user))
}

export function useAccount() {
  return useAppSelector((state) => state.auth.user)
}

export async function createAccount(input: { fullName: string; email: string; password: string }) {
  const payload = await apiRequest<AuthPayload>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(input),
  })
  storeToken(payload.token)
  storeAccount(payload.user)
  return payload.user
}

export async function login(input: { email: string; password: string }) {
  const payload = await apiRequest<AuthPayload>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  })
  storeToken(payload.token)
  storeAccount(payload.user)
  return payload.user
}

export async function fetchCurrentAccount() {
  const payload = await apiRequest<{ user: AccountUser }>('/auth/me')
  storeAccount(payload.user)
  return payload.user
}

export async function updateAccount(input: Partial<AccountUser>) {
  const payload = await apiRequest<{ user: AccountUser }>('/users/me', {
    method: 'PATCH',
    body: JSON.stringify(input),
  })
  storeAccount(payload.user)
  return payload.user
}

export async function changePassword(input: { currentPassword: string; newPassword: string }) {
  return apiRequest<{ ok: boolean; passwordUpdatedAt: string }>('/users/me/password', {
    method: 'PATCH',
    body: JSON.stringify(input),
  })
}

export async function savePageData<T>(_slug: string, data: T) {
  return data
}

export function usePageData<T>(slug: string) {
  return useApiData<T>(`/pages/${slug}`)
}
