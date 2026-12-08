import { useState } from "react";
import { FaAngleDown } from "react-icons/fa6";

const Accordion = ({ title, children, className = "" }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={className}>
            <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setIsOpen(prev => !prev)}
            >
                <span className="font-bold">{title}</span>
                <FaAngleDown
                    className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
            </div>

            <div
                className={`grid transition-all duration-300
                            ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
                <div className="overflow-hidden">
                    <div className="pt-3">{children}</div>
                </div>
            </div>
        </div>
    );
};

export default Accordion;