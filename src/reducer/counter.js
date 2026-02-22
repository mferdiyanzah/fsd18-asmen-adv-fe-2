import { configureStore } from "@reduxjs/toolkit";

const initialState = {count: 0, theme: 'light'}

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case 'increment':
      return {
        count: state.count + 1, 
        theme: state.theme === 'light' ? 'dark' : 'light'
      }
    case 'decreament':
      return {
        count: state.count - 1,
        theme: state.theme
      }
    default:
      return state;
  }
}

const store = configureStore({reducer: counterReducer})

export {
  store,
  counterReducer
}