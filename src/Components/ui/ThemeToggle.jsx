import { FaSun, FaMoon } from "react-icons/fa6";
import { useTheme } from "../context/ThemeContext.jsx";

const ThemeToggle = () => {
    const { isLight, setIsLight } = useTheme();

    return (
        <button
            onClick={() => setIsLight(prev => !prev)}
            className={`relative w-16 h-8 rounded-full cursor-pointer transition-colors duration-300
                        ${isLight ? "bg-yellow-300" : "bg-gray-700"}`}
        >
            <span
                className={`absolute top-1 left-1 h-6 w-6 rounded-full bg-white text-black
                            flex items-center justify-center transition-transform duration-300
                            ${isLight ? "translate-x-0" : "translate-x-8"}`}
            >
                {isLight ? <FaSun size={14}/> : <FaMoon size={14}/>}
            </span>
        </button>
    );
};

export default ThemeToggle;