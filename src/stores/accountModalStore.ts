import { create } from 'zustand'

export type AccountTab = 'deposit' | 'withdraw'

interface AccountModalState {
  open: boolean
  tab: AccountTab
  openAccountModal: (tab: AccountTab) => void
  setOpen: (open: boolean) => void
}

export const useAccountModalStore = create<AccountModalState>((set) => ({
  open: false,
  tab: 'deposit',
  openAccountModal: (tab) => set({ tab, open: true }),
  setOpen: (open) => set({ open }),
}))
