"use client"

import * as React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { ThemeProviderProps } from "next-themes/dist/types"

type Theme = "dark" | "light" | "system"

type ThemeContextType = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({
  children,
  defaultTheme = "system",
  value: _value,
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme")
      return (savedTheme && (savedTheme === "dark" || savedTheme === "light" || savedTheme === "system")
        ? savedTheme
        : defaultTheme) as Theme
    }
    return defaultTheme as Theme
  })

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light"
      root.classList.add(systemTheme)
      return
    }

    root.classList.add(theme)
  }, [theme])

  useEffect(() => {
    // Define CSS variables for theme colors
    const root = document.documentElement
    
    if (theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      // Dark theme colors
      root.style.setProperty("--primary-color", "59, 130, 246"); // blue-500
      root.style.setProperty("--secondary-color", "34, 211, 238"); // cyan-400
      root.style.setProperty("--background-color", "17, 24, 39"); // gray-900
      root.style.setProperty("--text-color", "243, 244, 246"); // gray-100
      root.style.setProperty("--text-secondary", "156, 163, 175"); // gray-400
    } else {
      // Light theme colors
      root.style.setProperty("--primary-color", "37, 99, 235"); // blue-600
      root.style.setProperty("--secondary-color", "6, 182, 212"); // cyan-500
      root.style.setProperty("--background-color", "255, 255, 255"); // white
      root.style.setProperty("--text-color", "17, 24, 39"); // gray-900
      root.style.setProperty("--text-secondary", "75, 85, 99"); // gray-600
    }
  }, [theme])

  const value: ThemeContextType = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem("theme", theme)
      setTheme(theme)
    },
  }

  return (
    <ThemeContext.Provider value={value} {...props}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}