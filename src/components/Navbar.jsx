import React, { useContext } from 'react'
import ThemeContext from '../context/useTheme'

const Navbar = () => {
  const {count, setCount} = useContext(ThemeContext)

  console.log('========== navbar rerendered ============')

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => setCount(prev => prev + 1)}>Add Cuy</button>
    </div>
  )
}

export default Navbar