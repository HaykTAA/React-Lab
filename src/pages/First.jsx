import {useNavigate} from "react-router-dom";
import Button from "../Components/ui/Button.jsx";
import {LOGIN_PAGE, REGISTRATION_PAGE} from "./paths.jsx";
import reactLogo from "../assets/react.svg";
import {useTranslation} from "react-i18next";
import SideAurora from "../Components/SideAurora.jsx";
import {useTheme} from "../Components/context/ThemeContext.jsx";
import Typewriter from "../Components/ui/Typewriter.jsx";


const First = () => {
    const navigate = useNavigate();
    const {t} = useTranslation();
    const {isLight} = useTheme();
    return (
        <div className="w-full flex justify-center h-[calc(100vh-100px)]">
            <SideAurora />
            <div className='w-full px-60 h-full flex justify-between gap-35 items-center'>
                <img
                    src={reactLogo}
                    className="size-50"
                    alt="react logo"
                />
                <div
                    className="gap-y-6 w-min-130 flex flex-col justify-center items-center"
                >
                   <div>
                       <Typewriter
                           className="text-5xl font-bold"  // твои прежние классы заголовка
                           phrases={[
                               t("Learn on Real Projects"),
                               t("Learn React by doing"),
                               t("Build real projects")
                           ]}
                       />
                   </div>
                    <div
                        className="flex flex-col justify-center items-center gap-4"
                    >
                        <Button
                            onClick={() => navigate(REGISTRATION_PAGE)}
                            className="w-80 py-4 rounded-xl font-bold text-white bg-blue-700 hover:bg-blue-600 transition"
                        >
                            {t("GET STARTED")}
                        </Button>

                        {/* вторичная: I ALREADY HAVE AN ACCOUNT */}
                        <Button
                            onClick={() => navigate(LOGIN_PAGE)}
                            className={`w-80 py-4 rounded-xl font-bold border-2 transition
                            ${isLight
                                ? "border-blue-700 text-blue-700 hover:bg-blue-50"
                                : "border-blue-400 text-blue-400 hover:bg-gray-800"}`}
                        >
                            {t("I ALREADY HAVE AN ACCOUNT")}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default First;