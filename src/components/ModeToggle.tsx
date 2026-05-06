"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ModeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    // Prevent hydration mismatch
    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    const isLight = theme === "light"

    return (
        <button
            onClick={() => setTheme(isLight ? "dark" : "light")}
            className="relative inline-flex h-9 w-16 items-center rounded-full bg-gold/50 transition-colors duration-300"
        >
            {/* Track Glow */}
            <span className="absolute inset-0 rounded-full bg-gradient-primary opacity-20" />

            {/* Thumb */}
            <span
                className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-background shadow-card transition-all duration-300 ${isLight ? "translate-x-8" : "translate-x-1"
                    }`}
            >
                {/* Icons */}
                <Sun
                    className={`h-4 w-4 absolute transition-all duration-300 ${isLight ? "scale-100 rotate-0" : "scale-0 -rotate-90"
                        }`}
                />
                <Moon
                    className={`h-4 w-4 absolute transition-all duration-300 ${!isLight ? "scale-100 rotate-0" : "scale-0 rotate-90"
                        }`}
                />
            </span>
        </button>
    )
}