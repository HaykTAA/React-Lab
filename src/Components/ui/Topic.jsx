import {useState} from "react";
import { useTheme } from "../context/ThemeContext.jsx";
function Topic({ onStart, name, project }) {
    const [open, setOpen] = useState(false);
    const { isLight } = useTheme();

    return (
        <div
            className={`${
                isLight
                    ? "bg-white text-black border-gray-300"
                    : "bg-gray-900 text-white border-gray-700"
            } w-full max-w-3xl mx-auto border rounded-2xl shadow-lg p-6 space-y-5`}
        >
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold">{name}</h2>
            </div>

            <div className={`border-t ${isLight ? "border-gray-300" : "border-gray-600"}`}></div>

            <p className={`text-lg ${isLight ? "text-gray-600" : "text-gray-300"}`}>
                Mini Project: <span className="font-semibold">{project}</span>
            </p>

            <button
                className="w-full bg-blue-700 hover:bg-blue-600 transition text-xl font-semibold py-3 rounded-xl shadow-md text-white"
                onClick={() => {
                    onStart();
                    setOpen(true);
                }}
            >
                start
            </button>
        </div>
    );
}
export default Topic;