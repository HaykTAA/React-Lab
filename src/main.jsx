import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"
import i18next from "i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import {initReactI18next} from "react-i18next";
import I18NextHttpBackend from "i18next-http-backend";
import SleepProvider from "./Components/Lessons/context/Context.jsx";
import {Provider} from "react-redux";
import storeLesson from "./Components/Lessons/redux/store.js";
import store from "./redux/store.js";
import {ThemeProvider} from "./Components/context/ThemeContext.jsx";

i18next
    .use(initReactI18next)
    .use(I18nextBrowserLanguageDetector)
    .use(I18NextHttpBackend)
    .init({
        supportedLngs: ['en', 'am', 'ru', "hy", "eng", "rus"],
        fallbackLng: 'en',
        backend: {
            loadPath: "/locales/{{lng}}/translation.json"
        }
    })


createRoot(document.getElementById('root')).render(
    <ThemeProvider>
        <Provider store={store}>
            <Provider store={storeLesson}>
                <StrictMode>
                    <BrowserRouter>
                        <SleepProvider>
                            <App/>
                        </SleepProvider>
                    </BrowserRouter>
                </StrictMode>,
            </Provider>
        </Provider>
    </ThemeProvider>
)
