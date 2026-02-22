import { useContext } from "react"
import ThemeContext from "../context/useTheme"

const Checkout = () => {
  const {count} = useContext(ThemeContext)
  return <>Checkout: {count}</>
}

export default Checkout