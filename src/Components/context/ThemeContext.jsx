import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext({});

export const ThemeProvider = ({ children }) => {
    // true = light theme (default)
    const [isLight, setIsLight] = useState(() => localStorage.getItem("theme") !== "dark");

    useEffect(() => {
        document.documentElement.classList.toggle("dark", !isLight);
        localStorage.setItem("theme", isLight ? "light" : "dark");
    }, [isLight]);

    return (
        <ThemeContext.Provider value={{ isLight, setIsLight }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);