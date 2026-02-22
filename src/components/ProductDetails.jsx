import React, { useContext } from 'react'
import ThemeContext from '../context/useTheme'

const ProductDetails = () => {
  const {theme, setTheme} = useContext(ThemeContext)
  console.log('product details rendered')
  return (
    <div>
      ProductDetails: {theme}

      <button onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}>Ganti tema bro</button>
    </div>
  )
}

export default ProductDetails