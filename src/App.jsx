
import './App.css'
import { useMyStore } from './store'
import { Timer } from './Timer';
import { ThemeSwitcher } from './theme.switcher';

function App() {

  return (
    <>
      <h1> Focus App </h1>
      <Timer />
      <ThemeSwitcher />
    </>
  )
}

export default App
