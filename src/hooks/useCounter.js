import { create } from "zustand";

const useCounter = create((set) => ({
  count: 0,
  theme: 'light',
  increaseCounter: () => set((state) => (
    {
      ...state, 
      count: state.count + 1
    })
  ),
  changeTheme: () => set((state) => (
    {
      ...state,
      theme: state.theme === 'light' ? 'dark' : 'light'
    }
  ))
}))

export default useCounter