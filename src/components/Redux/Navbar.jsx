import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Navbar = () => {
  const state = useSelector(state => state);
  const dispatch =useDispatch()
 
  return (
    <div>
      <h1>Redux</h1>
      <h5>Count: {state.count}</h5>
      <h5>Theme: {state.theme}</h5>
      <button onClick={() => dispatch({type: 'increment'})}>Tambah dong</button>
      <button onClick={() => dispatch({type: 'decreament'})}>Kurang dong</button>
    </div>
  )
}

export default Navbar