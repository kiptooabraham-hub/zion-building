import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { SettingsProvider } from "./context/SettingsContext";

import "./index.css";

import AOS from "aos";
import "aos/dist/aos.css";

/*
|--------------------------------------------------------------------------
| Initialize AOS Animations
|--------------------------------------------------------------------------
*/

AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out",
    offset: 100,
});

/*
|--------------------------------------------------------------------------
| Render Application
|--------------------------------------------------------------------------
*/

ReactDOM.createRoot(document.getElementById("root")).render(

    <React.StrictMode>

        <BrowserRouter>

            <SettingsProvider>

                <App />

            </SettingsProvider>

        </BrowserRouter>

    </React.StrictMode>

);