import {useEffect, useState} from "react";

const Typewriter = ({phrases, typeSpeed = 80, eraseSpeed = 40, pause = 1500, className}) => {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [isErasing, setIsErasing] = useState(false);
    const longest = phrases.reduce((a, b) => (b.length > a.length ? b : a), "");
    const key = phrases.join("|"); // меняется при смене языка

    useEffect(() => {
        setText("");
        setIndex(0);
        setIsErasing(false);
    }, [key]);

    useEffect(() => {
        const current = phrases[index];
        let timeout;

        if (!isErasing && text === current) {
            timeout = setTimeout(() => setIsErasing(true), pause);
        } else if (isErasing && text === "") {
            setIsErasing(false);
            setIndex((i) => (i + 1) % phrases.length);
        } else {
            timeout = setTimeout(() => {
                setText(isErasing
                    ? current.slice(0, text.length - 1)
                    : current.slice(0, text.length + 1));
            }, isErasing ? eraseSpeed : typeSpeed);
        }

        return () => clearTimeout(timeout);
    }, [text, isErasing, index, key]);

    return (
        <h1 className={`grid text-center ${className}`}>
        <span className="invisible col-start-1 row-start-1" aria-hidden="true">
            {longest}|
        </span>
            <span className="col-start-1 row-start-1">
            {text}
                <span className="animate-pulse">|</span>
        </span>
        </h1>
    );
};

export default Typewriter;