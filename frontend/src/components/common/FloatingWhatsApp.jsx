import { FaWhatsapp } from "react-icons/fa";
import { useSettings } from "../../context/SettingsContext";

export default function FloatingWhatsApp() {
    const { settings } = useSettings();

    if (!settings?.whatsapp) return null;

    const whatsappNumber = settings.whatsapp.replace(/\D/g, "");

    if (!whatsappNumber) return null;

    return (
        <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="
                fixed
                bottom-4 right-4
                sm:bottom-6 sm:right-6
                z-40
                w-14 h-14
                sm:w-16 sm:h-16
                rounded-full
                bg-green-500
                hover:bg-green-600
                active:bg-green-600
                text-white
                flex items-center justify-center
                shadow-2xl
                transition-all duration-300
                hover:scale-110
                focus:outline-none
                focus-visible:ring-4
                focus-visible:ring-green-300
            "
        >
            <FaWhatsapp className="text-2xl sm:text-3xl" />
        </a>
    );
}