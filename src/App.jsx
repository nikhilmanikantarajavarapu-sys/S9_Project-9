import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './Styled.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Page>
      <h1>This is sample page  </h1>
    </Page>
    <Page1>
      <h1>This is sample page  </h1>
    </Page1>
    </>
  )
}

export default App
