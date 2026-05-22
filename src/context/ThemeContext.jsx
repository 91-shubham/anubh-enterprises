// src/context/ThemeContext.jsx

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {

  const [darkMode, setDarkMode] = useState(() => {

    const savedTheme =
      localStorage.getItem('darkMode')

    return savedTheme
      ? JSON.parse(savedTheme)
      : false
  })

  // SAVE THEME
  useEffect(() => {

    localStorage.setItem(
      'darkMode',
      JSON.stringify(darkMode)
    )

    if (darkMode) {

      document.documentElement.classList.add('dark')

    } else {

      document.documentElement.classList.remove('dark')
    }

  }, [darkMode])

  // TOGGLE
  const toggleDarkMode = () => {

    setDarkMode(!darkMode)
  }

  return (

    <ThemeContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
      }}
    >

      {children}

    </ThemeContext.Provider>
  )
}

export function useTheme() {

  return useContext(ThemeContext)
}