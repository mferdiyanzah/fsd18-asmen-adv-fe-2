import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Checkout from './components/Checkout'
import ThemeContext from './context/useTheme'
import NavbarRedux from './components/Redux/Navbar'
import ProductRedux from './components/Redux/Product'
import NavbarZustand from './components/Zustand/Navbar'
import { Provider } from 'react-redux'
import { store } from './reducer/counter'


const products = [
  {id: 1, name: 'Aqua'},
  {id: 2, name: 'KitKat'}
]

function App() {
  const [listOfProduct, setListOfProduct] = useState(products)
  const [theme, setTheme] = useState('light');
  const [count, setCount] = useState(0);

  return (
    <>
      {/* ==== useContext ==== */}
      <ThemeContext value={{theme, count, setCount, setTheme}}>
        <h1>Use Context</h1>
        <Navbar />
        <Products/>
        <Checkout listOfProduct={listOfProduct}/>
      </ThemeContext>
      <hr/>

      {/* ==== React Redux ==== */}
      <Provider store={store}>
        <NavbarRedux/>
        <ProductRedux/>
      </Provider>

      {/* Zustand */}
      <hr/>
      <h1>Zustand</h1>
      <NavbarZustand/>
    </>
  )
}

export default App
