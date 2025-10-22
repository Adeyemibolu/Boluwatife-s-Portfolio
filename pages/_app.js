import '../styles/globals.css'
import { useEffect, useState } from 'react'

function MyApp({ Component, pageProps }) {
  const [theme, setTheme] = useState('dark')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div style={{minHeight: '100vh'}}>
        <Component {...pageProps} theme={theme} setTheme={setTheme} />
      </div>
    </div>
  )
}

export default MyApp
