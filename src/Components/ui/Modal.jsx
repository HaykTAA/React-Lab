import { useTheme } from "../context/ThemeContext.jsx";

const Modal = ({ setVisible, children }) => {

    const { isLight } = useTheme();

    return (
        <div
            className="fixed inset-0 z-50 bg-black/20 flex justify-center items-center"
            onClick={() => setVisible(false)}
        >
            <div
                className={`w-[1000px] min-h-[400px] max-h-[600px] overflow-auto flex flex-col gap-3 rounded-md p-5
                            ${isLight ? "bg-white text-black" : "bg-neutral-800  text-white"}`}
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>
    );
};
export default Modal;