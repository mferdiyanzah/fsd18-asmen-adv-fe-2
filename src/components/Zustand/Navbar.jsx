import React from 'react'
import useCounter from '../../hooks/useCounter'

const Navbar = () => {
  const count = useCounter(state => state.count)
  const increment = useCounter((state) => state.increaseCounter)

  return (
    <div>
      count: {count}
      <button onClick={increment}>Tambahhhhh</button>
    </div>
  )
}

export default Navbar