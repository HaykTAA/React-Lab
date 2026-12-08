import {FaLess, FaBars, FaXmark} from "react-icons/fa6";
import Button from "../ui/Button.jsx";
import {useNavigate} from "react-router-dom";
import {FIRST_PAGE, HOME_PAGE} from "../../pages/routes.jsx";
import {CgProfile} from "react-icons/cg";
import i18next from "i18next";
import {useState, useEffect} from "react";
import ThemeToggle from "../ui/ThemeToggle.jsx";
import axios from "axios";
import Accordion from "../ui/Accordion.jsx";
import {useTheme} from "../context/ThemeContext.jsx";
import {useTranslation} from "react-i18next";

const languages = [
    {
        id: "en",
        language: "en",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh7RZavzRPhYqeh3V3x0yOuNj9KU5cVb8z6g&s"
    },
    {
        id: "am",
        language: "am",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Flag_of_Armenia.svg/330px-Flag_of_Armenia.svg.png"
    },
    {
        id: "ru",
        language: "ru",
        img: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f3/Flag_of_Russia.svg/330px-Flag_of_Russia.svg.png"
    },
];

const Header = () => {
    const [currentUser, setCurrentUser] = useState(null)
    const [isBarsOpen, setIsBarsOpen] = useState(false)
    const navigate = useNavigate()
    const {isLight} = useTheme();
    const {t} = useTranslation();

    const borderColor = isLight ? "border-gray-600" : "border-gray-400";

    const limit = () => {
        navigate(currentUser ? HOME_PAGE : FIRST_PAGE);
    };

    const getCurrentUser = async () => {
        const res = await axios.get("http://localhost:3000/currentUser");
        const isEmpty = !res.data.username;
        setCurrentUser(isEmpty ? null : res.data);
    }

    useEffect(() => {
        getCurrentUser();
        const interval = setInterval(getCurrentUser, 500);
        return () => clearInterval(interval);
    }, []);

    const handleLogOut = async () => {
        try {
            await axios.patch("http://localhost:3000/currentUser", {
                id: null,
                username: null,
                email: null,
                password: null
            });
            setCurrentUser(null);
            navigate(FIRST_PAGE);
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    const handleDelete = async () => {
        if (!currentUser) return;
        try {
            await axios.delete(`http://localhost:3000/users/${currentUser.id}`);
            await axios.patch("http://localhost:3000/currentUser", {
                id: null,
                username: null,
                email: null,
                password: null,
            });
            setCurrentUser(null);
            navigate(FIRST_PAGE);
        } catch (err) {
            console.error("Account deletion failed:", err);
        }
    };

    return (
        <div className={`${!currentUser ? "px-40": "" } h-15 flex justify-between items-center mx-[4%]`}>
            {/* LOGO */}
            <span className="flex cursor-pointer" onClick={limit}>
                <h1 className="text-5xl text-cyan-400 font-bold">
                    Limit
                </h1>
                <FaLess className={isLight ? "text-black" : "text-white"} size={38}/>
            </span>

            {/* BURGER */}
            <button onClick={() => setIsBarsOpen(true)}>
                <FaBars size={30}/>
            </button>

            {/* НЕВИДИМЫЙ СЛОЙ: клик мимо меню закрывает его */}
            <div
                onClick={() => setIsBarsOpen(false)}
                className={`fixed inset-0 z-40 ${isBarsOpen ? "" : "pointer-events-none"}`}
            />

            {/* ПАНЕЛЬ */}
            <div
                className={`${isLight ? "bg-white text-black" : "bg-gray-900 text-white"}
                    flex flex-col gap-5 fixed top-0 right-0 h-full w-80 z-50 p-6
                    border-l ${borderColor} shadow-2xl
                    transition-transform duration-300
                    ${isBarsOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                <button onClick={() => setIsBarsOpen(false)}>
                    <FaXmark size={28}/>
                </button>

                <div className="flex flex-col gap-5 px-2">
                    <Accordion className={`border p-1.5 ${borderColor}`} title={t("faq_title")}>
                        <div className={`flex flex-col border p-1.5 gap-3 ${borderColor}`}>
                            <Accordion title={t("faq_q1")}>
                                <p>{t("faq_a1")}</p>
                            </Accordion>
                            <Accordion title={t("faq_q2")}>
                                <p>{t("faq_a2")}</p>
                            </Accordion>
                            <Accordion title={t("faq_q3")}>
                                <p>{t("faq_a3")}</p>
                            </Accordion>
                        </div>
                    </Accordion>

                    {/* PROFILE */}
                    {currentUser && (
                        <Accordion
                            className={`border p-1.5 ${borderColor}`}
                            title={
                                <span className="flex gap-2 items-center capitalize text-xl">
                                    <CgProfile className="size-6"/>
                                    {currentUser.username}
                                </span>
                            }
                        >
                            <div className="flex gap-3">
                                <Button
                                    className="font-bold"
                                    onClick={() => {
                                        handleLogOut();
                                        setIsBarsOpen(false);
                                    }}
                                >
                                    Logout
                                </Button>
                                <Button
                                    className="font-bold"
                                    onClick={() => {
                                        handleDelete();
                                        setIsBarsOpen(false);
                                    }}
                                >
                                    Delete
                                </Button>
                            </div>
                        </Accordion>
                    )}

                    {/* LANGUAGES */}
                    <div className="flex w-full justify-between">
                        {languages.map(el => (
                            <div
                                className="border w-10 h-10 rounded-3xl cursor-pointer"
                                key={el.id}
                                onClick={() => i18next.changeLanguage(el.language)}
                            >
                                <img
                                    className="h-10 w-10 rounded-full"
                                    src={el.img}
                                    alt={el.language}
                                />
                            </div>
                        ))}
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h1 className="font-bold text-xl">contact us</h1>
                        <pre>
                            sm.example@gmail.com <br/>
                            +64833542245244545488
                        </pre>
                    </div>

                    <ThemeToggle/>
                </div>
            </div>
        </div>
    );
};

export default Header;