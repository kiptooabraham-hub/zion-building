import { useEffect, useMemo, useRef, useState } from "react";
import {
    FaBuilding,
    FaCheck,
    FaChevronDown,
    FaCog,
    FaFacebookF,
    FaGlobe,
    FaImage,
    FaInstagram,
    FaLinkedinIn,
    FaMapMarkerAlt,
    FaPalette,
    FaPhone,
    FaSearch,
    FaSave,
    FaTimes,
    FaTiktok,
    FaTwitter,
    FaUpload,
    FaYoutube,
} from "react-icons/fa";

import { getSettings, updateSettings } from "../services/settings";

const sections = [
    {
        id: "general",
        label: "General",
        description: "Company information",
        icon: FaBuilding,
    },
    {
        id: "branding",
        label: "Branding",
        description: "Logo and colours",
        icon: FaPalette,
    },
    {
        id: "homepage",
        label: "Homepage",
        description: "Hero section",
        icon: FaImage,
    },
    {
        id: "contact",
        label: "Contact",
        description: "Location and hours",
        icon: FaPhone,
    },
    {
        id: "social",
        label: "Social Media",
        description: "Social profiles",
        icon: FaGlobe,
    },
    {
        id: "seo",
        label: "SEO",
        description: "Search visibility",
        icon: FaSearch,
    },
    {
        id: "status",
        label: "Website Status",
        description: "Availability",
        icon: FaCog,
    },
];

const socialFields = [
    { key: "facebook", label: "Facebook", icon: FaFacebookF },
    { key: "instagram", label: "Instagram", icon: FaInstagram },
    { key: "linkedin", label: "LinkedIn", icon: FaLinkedinIn },
    { key: "twitter", label: "X / Twitter", icon: FaTwitter },
    { key: "youtube", label: "YouTube", icon: FaYoutube },
    { key: "tiktok", label: "TikTok", icon: FaTiktok },
];

const initialSettings = {
    company_name: "",
    company_tagline: "",
    company_email: "",
    company_phone: "",
    whatsapp: "",
    address: "",
    city: "",
    country: "",
    about: "",

    logo: "",
    favicon: "",
    footer_logo: "",
    primary_color: "#1d4ed8",
    secondary_color: "#0f172a",

    hero_title: "",
    hero_subtitle: "",
    hero_image: "",
    hero_primary_button: "",
    hero_primary_link: "",
    hero_secondary_button: "",
    hero_secondary_link: "",

    opening_hours: "",
    google_map: "",

    facebook: "",
    instagram: "",
    linkedin: "",
    twitter: "",
    youtube: "",
    tiktok: "",

    website_title: "",
    meta_description: "",
    meta_keywords: "",
    footer_text: "",

    active: true,
};

function cn(...classes) {
    return classes.filter(Boolean).join(" ");
}

function getErrorMessage(error) {
    const data = error?.response?.data;

    if (data?.errors) {
        return Object.values(data.errors)
            .flat()
            .filter(Boolean)
            .join(" ");
    }

    return (
        data?.message ||
        error?.message ||
        "Something went wrong. Please try again."
    );
}

function SectionCard({
    id,
    title,
    description,
    icon: Icon,
    children,
}) {
    return (
        <section
            id={`settings-${id}`}
            className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
            <div className="border-b border-slate-100 px-4 py-4 sm:px-6">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                        <Icon className="text-sm" />
                    </div>

                    <div className="min-w-0">
                        <h2 className="text-sm font-bold text-slate-900 sm:text-base">
                            {title}
                        </h2>

                        <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:text-sm">
                            {description}
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-4 sm:p-6">{children}</div>
        </section>
    );
}

function Field({
    label,
    value,
    onChange,
    placeholder = "",
    type = "text",
    help = "",
    required = false,
}) {
    return (
        <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
                {label}

                {required && (
                    <span className="ml-1 text-red-500">*</span>
                )}
            </label>

            <input
                type={type}
                value={value ?? ""}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            />

            {help && (
                <p className="mt-1.5 text-[11px] leading-4 text-slate-400">
                    {help}
                </p>
            )}
        </div>
    );
}

function TextArea({
    label,
    value,
    onChange,
    placeholder = "",
    rows = 4,
    maxLength,
    help = "",
}) {
    const length = String(value || "").length;

    return (
        <div>
            <div className="mb-1.5 flex items-center justify-between gap-3">
                <label className="text-xs font-semibold text-slate-700 sm:text-sm">
                    {label}
                </label>

                {maxLength && (
                    <span
                        className={cn(
                            "text-[11px]",
                            length > maxLength
                                ? "text-red-500"
                                : "text-slate-400"
                        )}
                    >
                        {length}/{maxLength}
                    </span>
                )}
            </div>

            <textarea
                value={value ?? ""}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                rows={rows}
                maxLength={maxLength}
                className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            />

            {help && (
                <p className="mt-1.5 text-[11px] leading-4 text-slate-400">
                    {help}
                </p>
            )}
        </div>
    );
}

function ImageUpload({
    label,
    description,
    value,
    onChange,
    accept = "image/png,image/jpeg,image/webp,image/x-icon",
}) {
    const inputRef = useRef(null);
    const [preview, setPreview] = useState("");

    useEffect(() => {
        if (value instanceof File) {
            const url = URL.createObjectURL(value);

            setPreview(url);

            return () => URL.revokeObjectURL(url);
        }

        setPreview(value || "");
    }, [value]);

    return (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-3 sm:p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
                    {preview ? (
                        <img
                            src={preview}
                            alt={label}
                            className="h-full w-full object-contain p-2"
                        />
                    ) : (
                        <FaImage className="text-xl text-slate-300" />
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">
                        {label}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                        {description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="inline-flex h-9 items-center gap-2 rounded-lg bg-slate-900 px-3.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                        >
                            <FaUpload />

                            {preview ? "Replace" : "Upload"}
                        </button>

                        {preview && (
                            <button
                                type="button"
                                onClick={() => onChange("")}
                                className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                            >
                                <FaTimes />
                                Remove
                            </button>
                        )}
                    </div>

                    <input
                        ref={inputRef}
                        type="file"
                        accept={accept}
                        className="hidden"
                        onChange={(event) => {
                            const file = event.target.files?.[0];

                            if (file) {
                                onChange(file);
                            }

                            event.target.value = "";
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

function ColorField({ label, value, onChange }) {
    return (
        <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
                {label}
            </label>

            <div className="flex h-11 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <input
                    type="color"
                    value={value || "#000000"}
                    onChange={(event) => onChange(event.target.value)}
                    className="h-full w-14 cursor-pointer border-0 bg-transparent p-1"
                />

                <input
                    type="text"
                    value={value || ""}
                    onChange={(event) => onChange(event.target.value)}
                    className="min-w-0 flex-1 border-0 px-3 text-sm text-slate-700 outline-none"
                    placeholder="#1d4ed8"
                />
            </div>
        </div>
    );
}

function Toggle({
    checked,
    onChange,
    label,
    description,
}) {
    return (
        <button
            type="button"
            onClick={() => onChange(!checked)}
            className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-slate-300"
        >
            <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800">
                    {label}
                </p>

                {description && (
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                        {description}
                    </p>
                )}
            </div>

            <span
                className={cn(
                    "relative h-6 w-11 shrink-0 rounded-full transition",
                    checked ? "bg-blue-600" : "bg-slate-300"
                )}
            >
                <span
                    className={cn(
                        "absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition",
                        checked ? "left-6" : "left-1"
                    )}
                />
            </span>
        </button>
    );
}

function SettingsNav({
    activeSection,
    onSelect,
}) {
    return (
        <div className="lg:sticky lg:top-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                <div className="hidden px-3 pb-2 pt-2 lg:block">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Settings
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-1 lg:block">
                    {sections.map((section) => {
                        const Icon = section.icon;
                        const active = activeSection === section.id;

                        return (
                            <button
                                key={section.id}
                                type="button"
                                onClick={() => onSelect(section.id)}
                                className={cn(
                                    "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition",
                                    active
                                        ? "bg-blue-50 text-blue-700"
                                        : "text-slate-600 hover:bg-slate-50"
                                )}
                            >
                                <span
                                    className={cn(
                                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                                        active
                                            ? "bg-blue-100"
                                            : "bg-slate-100"
                                    )}
                                >
                                    <Icon className="text-xs" />
                                </span>

                                <span className="min-w-0">
                                    <span className="block truncate text-xs font-semibold">
                                        {section.label}
                                    </span>

                                    <span className="hidden truncate text-[10px] text-slate-400 sm:block lg:block">
                                        {section.description}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function MobileSectionSelect({
    activeSection,
    onSelect,
}) {
    const current =
        sections.find(
            (section) => section.id === activeSection
        ) || sections[0];

    const CurrentIcon = current.icon;

    return (
        <div className="relative lg:hidden">
            <select
                value={activeSection}
                onChange={(event) => onSelect(event.target.value)}
                className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 pr-10 text-sm font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            >
                {sections.map((section) => (
                    <option
                        key={section.id}
                        value={section.id}
                    >
                        {section.label} — {section.description}
                    </option>
                ))}
            </select>

            <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400" />

            <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-400">
                <CurrentIcon />
                <span>{current.description}</span>
            </div>
        </div>
    );
}

function Toast({ toast, onClose }) {
    if (!toast) return null;

    const success = toast.type === "success";

    return (
        <div className="fixed bottom-4 left-4 right-4 z-[100] sm:left-auto sm:right-6 sm:w-[380px]">
            <div
                className={cn(
                    "flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-2xl",
                    success
                        ? "border-emerald-200"
                        : "border-red-200"
                )}
            >
                <div
                    className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                        success
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-red-100 text-red-600"
                    )}
                >
                    {success ? <FaCheck /> : <FaTimes />}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-slate-800">
                        {success
                            ? "Settings saved"
                            : "Unable to save"}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                        {toast.message}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="text-slate-400 transition hover:text-slate-700"
                >
                    <FaTimes className="text-xs" />
                </button>
            </div>
        </div>
    );
}

export default function Settings() {
    const [settings, setSettings] = useState(initialSettings);
    const [originalSettings, setOriginalSettings] =
        useState(initialSettings);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeSection, setActiveSection] = useState("general");
    const [toast, setToast] = useState(null);

    const hasChanges = useMemo(
        () =>
            JSON.stringify(settings) !==
            JSON.stringify(originalSettings),
        [settings, originalSettings]
    );

    useEffect(() => {
        loadSettings();
    }, []);

    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(
            () => setToast(null),
            4500
        );

        return () => clearTimeout(timer);
    }, [toast]);

    function normalizeSettings(data) {
        return {
            ...initialSettings,
            ...(data || {}),
            active:
                data?.active === undefined
                    ? true
                    : Boolean(data.active),
        };
    }

    async function loadSettings() {
        setLoading(true);

        try {
            const data = await getSettings();
            const normalized = normalizeSettings(data);

            setSettings(normalized);
            setOriginalSettings(normalized);
        } catch (error) {
            console.error(
                "Failed to load settings:",
                error
            );

            setToast({
                type: "error",
                message: getErrorMessage(error),
            });
        } finally {
            setLoading(false);
        }
    }

    function handleChange(field, value) {
        setSettings((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    function scrollToSection(sectionId) {
        setActiveSection(sectionId);

        requestAnimationFrame(() => {
            document
                .getElementById(`settings-${sectionId}`)
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
        });
    }

    async function handleSave() {
        if (saving || !hasChanges) return;

        setSaving(true);

        try {
            const formData = new FormData();

            const imageFields = [
                "logo",
                "favicon",
                "hero_image",
                "footer_logo",
            ];

            const excludedFields = [
                "id",
                "created_at",
                "updated_at",
            ];

            Object.entries(settings).forEach(
                ([key, value]) => {
                    if (excludedFields.includes(key)) {
                        return;
                    }

                    if (imageFields.includes(key)) {
                        if (value instanceof File) {
                            formData.append(key, value);
                        }

                        return;
                    }

                    if (
                        value === null ||
                        value === undefined
                    ) {
                        return;
                    }

                    if (typeof value === "boolean") {
                        formData.append(
                            key,
                            value ? "1" : "0"
                        );

                        return;
                    }

                    formData.append(
                        key,
                        String(value)
                    );
                }
            );

            const updated =
                await updateSettings(formData);

            const normalized =
                normalizeSettings(updated);

            setSettings(normalized);
            setOriginalSettings(normalized);

            setToast({
                type: "success",
                message:
                    "Your website settings have been updated successfully.",
            });
        } catch (error) {
            console.error(
                "Failed to update settings:",
                error
            );

            console.error(
                "Validation response:",
                error?.response?.data
            );

            setToast({
                type: "error",
                message: getErrorMessage(error),
            });
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="relative min-h-full overflow-hidden rounded-3xl">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage:
                            "url('/images/settings.jpg')",
                    }}
                />

                <div className="absolute inset-0 bg-slate-950/70" />

                <div className="relative z-10 min-h-full space-y-6 p-4 sm:p-6 lg:p-8">
                    <div className="animate-pulse rounded-2xl bg-white/95 p-6">
                        <div className="h-4 w-24 rounded bg-slate-200" />

                        <div className="mt-3 h-8 w-64 rounded bg-slate-200" />

                        <div className="mt-2 h-4 w-96 max-w-full rounded bg-slate-200" />
                    </div>

                    <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
                        <div className="hidden h-72 rounded-2xl bg-white/95 shadow-sm lg:block" />

                        <div className="space-y-6">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-64 animate-pulse rounded-2xl bg-white/95 shadow-sm"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="relative min-h-full overflow-hidden rounded-3xl">
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        "url('/images/settings.jpg')",
                }}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-slate-950/70" />

            {/* Settings content */}
            <div className="relative z-10 mx-auto max-w-[1500px] space-y-5 p-4 sm:p-6 lg:p-8">
                {/* Header */}
                <div className="rounded-2xl border border-white/20 bg-white/95 px-4 py-5 shadow-xl backdrop-blur-sm sm:px-6 lg:px-7">
                    <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
                                <FaCog />
                                Website Configuration
                            </div>

                            <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                                Settings
                            </h1>

                            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
                                Manage your company information,
                                branding, homepage, contact details,
                                social profiles and search-engine
                                settings from one place.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                            {hasChanges && (
                                <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-700">
                                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                                    Unsaved changes
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={handleSave}
                                disabled={
                                    saving || !hasChanges
                                }
                                className={cn(
                                    "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition",
                                    saving || !hasChanges
                                        ? "cursor-not-allowed bg-slate-100 text-slate-400"
                                        : "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                                )}
                            >
                                <FaSave />

                                {saving
                                    ? "Saving..."
                                    : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile navigation */}
                <MobileSectionSelect
                    activeSection={activeSection}
                    onSelect={scrollToSection}
                />

                {/* Main layout */}
                <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
                    <SettingsNav
                        activeSection={activeSection}
                        onSelect={scrollToSection}
                    />

                    <div className="min-w-0 space-y-6">
                        {/* General */}
                        <SectionCard
                            id="general"
                            title="General Information"
                            description="The core information displayed throughout your website."
                            icon={FaBuilding}
                        >
                            <div className="grid gap-5 md:grid-cols-2">
                                <Field
                                    label="Company Name"
                                    value={settings.company_name}
                                    onChange={(value) =>
                                        handleChange(
                                            "company_name",
                                            value
                                        )
                                    }
                                    placeholder="Zion Building & Plumbing Technology"
                                    required
                                />

                                <Field
                                    label="Company Tagline"
                                    value={settings.company_tagline}
                                    onChange={(value) =>
                                        handleChange(
                                            "company_tagline",
                                            value
                                        )
                                    }
                                    placeholder="Building solutions that stand the test of time."
                                />

                                <Field
                                    label="Company Email"
                                    type="email"
                                    value={settings.company_email}
                                    onChange={(value) =>
                                        handleChange(
                                            "company_email",
                                            value
                                        )
                                    }
                                    placeholder="info@example.com"
                                />

                                <Field
                                    label="Primary Phone"
                                    value={settings.company_phone}
                                    onChange={(value) =>
                                        handleChange(
                                            "company_phone",
                                            value
                                        )
                                    }
                                    placeholder="+254 700 000 000"
                                />

                                <Field
                                    label="WhatsApp Number"
                                    value={settings.whatsapp}
                                    onChange={(value) =>
                                        handleChange(
                                            "whatsapp",
                                            value
                                        )
                                    }
                                    placeholder="+254 700 000 000"
                                    help="Use an international number format."
                                />

                                <Field
                                    label="City"
                                    value={settings.city}
                                    onChange={(value) =>
                                        handleChange(
                                            "city",
                                            value
                                        )
                                    }
                                    placeholder="Nairobi"
                                />

                                <Field
                                    label="Country"
                                    value={settings.country}
                                    onChange={(value) =>
                                        handleChange(
                                            "country",
                                            value
                                        )
                                    }
                                    placeholder="Kenya"
                                />
                            </div>

                            <div className="mt-5">
                                <TextArea
                                    label="Company Address"
                                    value={settings.address}
                                    onChange={(value) =>
                                        handleChange(
                                            "address",
                                            value
                                        )
                                    }
                                    placeholder="Enter the company's physical address..."
                                    rows={3}
                                />
                            </div>

                            <div className="mt-5">
                                <TextArea
                                    label="About the Company"
                                    value={settings.about}
                                    onChange={(value) =>
                                        handleChange(
                                            "about",
                                            value
                                        )
                                    }
                                    placeholder="Tell visitors what your company does, your experience and what makes you different..."
                                    rows={6}
                                    maxLength={3000}
                                />
                            </div>
                        </SectionCard>

                        {/* Branding */}
                        <SectionCard
                            id="branding"
                            title="Branding & Visual Identity"
                            description="Control the visual identity used across the website."
                            icon={FaPalette}
                        >
                            <div className="grid gap-4 xl:grid-cols-2">
                                <ImageUpload
                                    label="Main Logo"
                                    description="Primary logo used in the website header."
                                    value={settings.logo}
                                    onChange={(value) =>
                                        handleChange(
                                            "logo",
                                            value
                                        )
                                    }
                                />

                                <ImageUpload
                                    label="Footer Logo"
                                    description="Logo displayed in the website footer."
                                    value={settings.footer_logo}
                                    onChange={(value) =>
                                        handleChange(
                                            "footer_logo",
                                            value
                                        )
                                    }
                                />

                                <ImageUpload
                                    label="Favicon"
                                    description="Small icon displayed in browser tabs."
                                    value={settings.favicon}
                                    onChange={(value) =>
                                        handleChange(
                                            "favicon",
                                            value
                                        )
                                    }
                                    accept="image/png,image/jpeg,image/x-icon"
                                />
                            </div>

                            <div className="mt-6 border-t border-slate-100 pt-6">
                                <div className="mb-4">
                                    <h3 className="text-sm font-bold text-slate-800">
                                        Brand Colours
                                    </h3>

                                    <p className="mt-1 text-xs text-slate-500">
                                        These colours can be used by
                                        your public website components.
                                    </p>
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <ColorField
                                        label="Primary Colour"
                                        value={settings.primary_color}
                                        onChange={(value) =>
                                            handleChange(
                                                "primary_color",
                                                value
                                            )
                                        }
                                    />

                                    <ColorField
                                        label="Secondary Colour"
                                        value={settings.secondary_color}
                                        onChange={(value) =>
                                            handleChange(
                                                "secondary_color",
                                                value
                                            )
                                        }
                                    />
                                </div>
                            </div>
                        </SectionCard>

                        {/* Homepage */}
                        <SectionCard
                            id="homepage"
                            title="Homepage Hero"
                            description="Control the first section visitors see when they open your website."
                            icon={FaImage}
                        >
                            <div className="grid gap-5">
                                <Field
                                    label="Hero Title"
                                    value={settings.hero_title}
                                    onChange={(value) =>
                                        handleChange(
                                            "hero_title",
                                            value
                                        )
                                    }
                                    placeholder="Building solutions that stand the test of time."
                                />

                                <TextArea
                                    label="Hero Subtitle"
                                    value={settings.hero_subtitle}
                                    onChange={(value) =>
                                        handleChange(
                                            "hero_subtitle",
                                            value
                                        )
                                    }
                                    placeholder="A short introduction to your company and services..."
                                    rows={4}
                                    maxLength={500}
                                />

                                <ImageUpload
                                    label="Hero Image"
                                    description="Large background or featured image displayed on the homepage."
                                    value={settings.hero_image}
                                    onChange={(value) =>
                                        handleChange(
                                            "hero_image",
                                            value
                                        )
                                    }
                                />

                                <div className="grid gap-5 border-t border-slate-100 pt-5 md:grid-cols-2">
                                    <Field
                                        label="Primary Button"
                                        value={
                                            settings.hero_primary_button
                                        }
                                        onChange={(value) =>
                                            handleChange(
                                                "hero_primary_button",
                                                value
                                            )
                                        }
                                        placeholder="Request a Quote"
                                    />

                                    <Field
                                        label="Primary Button Link"
                                        value={
                                            settings.hero_primary_link
                                        }
                                        onChange={(value) =>
                                            handleChange(
                                                "hero_primary_link",
                                                value
                                            )
                                        }
                                        placeholder="/quote"
                                    />

                                    <Field
                                        label="Secondary Button"
                                        value={
                                            settings.hero_secondary_button
                                        }
                                        onChange={(value) =>
                                            handleChange(
                                                "hero_secondary_button",
                                                value
                                            )
                                        }
                                        placeholder="Our Services"
                                    />

                                    <Field
                                        label="Secondary Button Link"
                                        value={
                                            settings.hero_secondary_link
                                        }
                                        onChange={(value) =>
                                            handleChange(
                                                "hero_secondary_link",
                                                value
                                            )
                                        }
                                        placeholder="/services"
                                    />
                                </div>
                            </div>
                        </SectionCard>

                        {/* Contact */}
                        <SectionCard
                            id="contact"
                            title="Contact & Location"
                            description="Manage business hours, location and map information."
                            icon={FaMapMarkerAlt}
                        >
                            <div className="grid gap-5 md:grid-cols-2">
                                <Field
                                    label="Opening Hours"
                                    value={settings.opening_hours}
                                    onChange={(value) =>
                                        handleChange(
                                            "opening_hours",
                                            value
                                        )
                                    }
                                    placeholder="Mon - Fri: 8:00 AM - 5:00 PM"
                                    help="You can include multiple lines if needed."
                                />

                                <Field
                                    label="Google Maps Link"
                                    value={settings.google_map}
                                    onChange={(value) =>
                                        handleChange(
                                            "google_map",
                                            value
                                        )
                                    }
                                    placeholder="https://maps.google.com/..."
                                    help="Paste the Google Maps location URL used by your website."
                                />
                            </div>
                        </SectionCard>

                        {/* Social */}
                        <SectionCard
                            id="social"
                            title="Social Media"
                            description="Add the social profiles visitors can use to connect with your company."
                            icon={FaGlobe}
                        >
                            <div className="grid gap-5 md:grid-cols-2">
                                {socialFields.map((field) => {
                                    const Icon = field.icon;

                                    return (
                                        <div key={field.key}>
                                            <label className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-slate-700 sm:text-sm">
                                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                                                    <Icon className="text-xs" />
                                                </span>

                                                {field.label}
                                            </label>

                                            <input
                                                type="url"
                                                value={
                                                    settings[
                                                        field.key
                                                    ] || ""
                                                }
                                                onChange={(event) =>
                                                    handleChange(
                                                        field.key,
                                                        event.target.value
                                                    )
                                                }
                                                placeholder={`https://${field.key}.com/...`}
                                                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        </SectionCard>

                        {/* SEO */}
                        <SectionCard
                            id="seo"
                            title="Search Engine Optimisation"
                            description="Improve how your website appears in Google and other search engines."
                            icon={FaSearch}
                        >
                            <div className="grid gap-5">
                                <Field
                                    label="Website Title"
                                    value={settings.website_title}
                                    onChange={(value) =>
                                        handleChange(
                                            "website_title",
                                            value
                                        )
                                    }
                                    placeholder="Zion Building & Plumbing Technology"
                                />

                                <TextArea
                                    label="Meta Description"
                                    value={settings.meta_description}
                                    onChange={(value) =>
                                        handleChange(
                                            "meta_description",
                                            value
                                        )
                                    }
                                    placeholder="A concise description of your company and services..."
                                    rows={4}
                                    maxLength={160}
                                />

                                <TextArea
                                    label="Meta Keywords"
                                    value={settings.meta_keywords}
                                    onChange={(value) =>
                                        handleChange(
                                            "meta_keywords",
                                            value
                                        )
                                    }
                                    placeholder="building construction, plumbing, renovations, Nairobi..."
                                    rows={3}
                                />

                                <TextArea
                                    label="Footer Text"
                                    value={settings.footer_text}
                                    onChange={(value) =>
                                        handleChange(
                                            "footer_text",
                                            value
                                        )
                                    }
                                    placeholder="Short copyright or company information displayed in the footer..."
                                    rows={3}
                                    maxLength={500}
                                />
                            </div>
                        </SectionCard>

                        {/* Status */}
                        <SectionCard
                            id="status"
                            title="Website Status"
                            description="Control whether the public website is active."
                            icon={FaCog}
                        >
                            <Toggle
                                checked={Boolean(settings.active)}
                                onChange={(value) =>
                                    handleChange(
                                        "active",
                                        value
                                    )
                                }
                                label="Website is active"
                                description="When enabled, visitors can access the public website normally."
                            />

                            <div className="mt-4 rounded-xl bg-blue-50 p-4">
                                <div className="flex gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                        <FaCheck className="text-xs" />
                                    </div>

                                    <div>
                                        <p className="text-xs font-bold text-blue-900">
                                            Settings are saved globally
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-blue-700/80">
                                            Changes made here can
                                            affect the public website
                                            after saving.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SectionCard>

                        {/* Bottom save bar */}
                        <div className="sticky bottom-4 z-20 rounded-2xl border border-white/20 bg-white/95 p-3 shadow-xl backdrop-blur sm:p-4">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div className="hidden min-w-0 sm:block">
                                    <p className="text-sm font-bold text-slate-800">
                                        {hasChanges
                                            ? "You have unsaved changes"
                                            : "Everything is up to date"}
                                    </p>

                                    <p className="mt-0.5 text-xs text-slate-400">
                                        Save your changes when you're
                                        ready.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleSave}
                                    disabled={
                                        saving || !hasChanges
                                    }
                                    className={cn(
                                        "inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition sm:w-auto",
                                        saving || !hasChanges
                                            ? "cursor-not-allowed bg-slate-100 text-slate-400"
                                            : "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                                    )}
                                >
                                    <FaSave />

                                    {saving
                                        ? "Saving Changes..."
                                        : "Save Changes"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <Toast
                    toast={toast}
                    onClose={() => setToast(null)}
                />
            </div>
        </div>
    );
}