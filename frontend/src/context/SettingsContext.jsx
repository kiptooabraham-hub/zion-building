import { createContext, useContext, useEffect, useState } from "react";
import { getSettings } from "../admin/services/settings";

const SettingsContext = createContext();

export function SettingsProvider({ children }) {

    const [settings, setSettings] = useState(null);

    const [loading, setLoading] = useState(true);

    async function loadSettings() {

        try {

            const data = await getSettings();

            setSettings(data);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadSettings();

    }, []);

    return (

        <SettingsContext.Provider

            value={{

                settings,

                setSettings,

                reloadSettings: loadSettings,

                loading,

            }}

        >

            {children}

        </SettingsContext.Provider>

    );

}

export function useSettings() {

    return useContext(SettingsContext);

}