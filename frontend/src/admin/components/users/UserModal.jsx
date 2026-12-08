import { useEffect, useState } from "react";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaUserShield,
    FaTimes,
    FaCheck,
    FaExclamationCircle,
    FaInfoCircle,
} from "react-icons/fa";

const EMPTY_FORM = {
    name: "",
    email: "",
    role: "",
    password: "",
    password_confirmation: "",
};

const VALID_ROLES = [
    "Admin",
    "Editor",
    "Super Admin",
];

export default function UserModal({
    open,
    user,
    loading = false,
    onClose,
    onSave,
}) {
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const isEditMode = Boolean(user);

    useEffect(() => {
        if (!open) return;

        if (user) {
            setForm({
                name: user.name || "",
                email: user.email || "",
                role: user.roles?.[0]?.name || user.role || "",
                password: "",
                password_confirmation: "",
            });
        } else {
            setForm({ ...EMPTY_FORM });
        }

        setErrors({});
        setTouched({});
    }, [open, user]);

    function validateField(field, value, currentForm = form) {
        const trimmed =
            typeof value === "string"
                ? value.trim()
                : value;

        switch (field) {
            case "name":
                if (!trimmed) {
                    return "Name is required.";
                }

                if (trimmed.length < 2) {
                    return "Name must contain at least 2 characters.";
                }

                if (trimmed.length > 255) {
                    return "Name cannot exceed 255 characters.";
                }

                return "";

            case "email":
                if (!trimmed) {
                    return "Email address is required.";
                }

                if (
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                        trimmed
                    )
                ) {
                    return "Please enter a valid email address.";
                }

                return "";

            case "role":
                if (!trimmed) {
                    return "Please select a role.";
                }

                if (!VALID_ROLES.includes(trimmed)) {
                    return "Please select a valid role.";
                }

                return "";

            case "password":
                if (!isEditMode && !trimmed) {
                    return "Password is required.";
                }

                if (
                    trimmed &&
                    trimmed.length < 8
                ) {
                    return "Password must contain at least 8 characters.";
                }

                return "";

            case "password_confirmation":
                if (!isEditMode && !trimmed) {
                    return "Please confirm the password.";
                }

                if (
                    trimmed ||
                    currentForm.password ||
                    currentForm.password_confirmation
                ) {
                    if (
                        trimmed !==
                        currentForm.password
                    ) {
                        return "Passwords do not match.";
                    }
                }

                return "";

            default:
                return "";
        }
    }

    function validateForm() {
        const newErrors = {};

        Object.keys(form).forEach((field) => {
            const error = validateField(
                field,
                form[field],
                form
            );

            if (error) {
                newErrors[field] = error;
            }
        });

        setErrors(newErrors);

        setTouched({
            name: true,
            email: true,
            role: true,
            password: true,
            password_confirmation: true,
        });

        return Object.keys(newErrors).length === 0;
    }

    function handleChange(event) {
        const { name, value } = event.target;

        const nextForm = {
            ...form,
            [name]: value,
        };

        setForm(nextForm);

        if (touched[name]) {
            const error = validateField(
                name,
                value,
                nextForm
            );

            setErrors((previous) => ({
                ...previous,
                [name]: error,
            }));
        }

        if (
            name === "password" &&
            touched.password_confirmation
        ) {
            const confirmationError =
                validateField(
                    "password_confirmation",
                    nextForm.password_confirmation,
                    nextForm
                );

            setErrors((previous) => ({
                ...previous,
                password_confirmation:
                    confirmationError,
            }));
        }

        if (
            name === "password_confirmation" &&
            touched.password
        ) {
            const passwordError =
                validateField(
                    "password",
                    nextForm.password,
                    nextForm
                );

            setErrors((previous) => ({
                ...previous,
                password: passwordError,
            }));
        }
    }

    function handleBlur(event) {
        const { name, value } = event.target;

        setTouched((previous) => ({
            ...previous,
            [name]: true,
        }));

        const error = validateField(
            name,
            value,
            form
        );

        setErrors((previous) => ({
            ...previous,
            [name]: error,
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (loading) return;

        if (!validateForm()) return;

        const payload = {
            name: form.name.trim(),
            email: form.email.trim(),
            role: form.role,
        };

        if (form.password) {
            payload.password = form.password;
            payload.password_confirmation =
                form.password_confirmation;
        }

        onSave(payload);
    }

    function handleClose() {
        if (loading) return;

        setForm({ ...EMPTY_FORM });
        setErrors({});
        setTouched({});

        onClose();
    }

    if (!open) return null;

    function inputClasses(field) {
        const hasError =
            touched[field] && errors[field];

        return `
            w-full
            rounded-xl
            border
            ${
                hasError
                    ? "border-red-300 bg-red-50/30"
                    : "border-slate-200 bg-slate-50"
            }
            py-3
            pl-11
            pr-4
            text-sm
            text-slate-900
            outline-none
            transition
            placeholder:text-slate-400
            hover:border-slate-300
            focus:border-blue-500
            focus:bg-white
            focus:ring-4
            focus:ring-blue-500/10
            disabled:cursor-not-allowed
            disabled:opacity-60
        `;
    }

    function errorMessage(field) {
        if (
            !touched[field] ||
            !errors[field]
        ) {
            return null;
        }

        return (
            <p
                id={`${field}-error`}
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600"
            >
                <FaExclamationCircle className="mt-0.5 shrink-0" />

                <span>{errors[field]}</span>
            </p>
        );
    }

    function fieldIcon(field) {
        const iconClass =
            "absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400";

        if (field === "name") {
            return (
                <FaUser
                    className={iconClass}
                />
            );
        }

        if (field === "email") {
            return (
                <FaEnvelope
                    className={iconClass}
                />
            );
        }

        if (field === "role") {
            return (
                <FaUserShield
                    className={iconClass}
                />
            );
        }

        return (
            <FaLock
                className={iconClass}
            />
        );
    }

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(event) => {
                if (
                    event.target ===
                    event.currentTarget
                ) {
                    handleClose();
                }
            }}
        >
            <div
                className="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="user-modal-title"
            >
                {/* HEADER */}
                <div className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 px-5 py-5 text-white sm:px-7 sm:py-6">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/10" />

                    <div className="relative flex items-start justify-between gap-4">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-200 ring-1 ring-white/10">
                                {isEditMode ? (
                                    <FaUser />
                                ) : (
                                    <FaUserShield />
                                )}
                            </div>

                            <div className="min-w-0">
                                <h2
                                    id="user-modal-title"
                                    className="truncate text-lg font-bold sm:text-xl"
                                >
                                    {isEditMode
                                        ? "Edit User"
                                        : "Add New User"}
                                </h2>

                                <p className="mt-1 text-xs leading-5 text-blue-100/70 sm:text-sm">
                                    {isEditMode
                                        ? "Update account details and permissions."
                                        : "Create a staff account for the administration system."}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={loading}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white/60 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Close user modal"
                        >
                            <FaTimes />
                        </button>
                    </div>
                </div>

                {/* FORM */}
                <form
                    onSubmit={handleSubmit}
                    className="flex min-h-0 flex-1 flex-col"
                >
                    <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-7">
                        <div className="grid gap-5 sm:grid-cols-2">

                            {/* NAME */}
                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="user-name"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Full Name
                                    <span className="ml-1 text-red-500">
                                        *
                                    </span>
                                </label>

                                <div className="relative">
                                    {fieldIcon("name")}

                                    <input
                                        id="user-name"
                                        name="name"
                                        type="text"
                                        value={form.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={loading}
                                        autoComplete="name"
                                        placeholder="e.g. John Mwangi"
                                        aria-invalid={Boolean(
                                            touched.name &&
                                                errors.name
                                        )}
                                        aria-describedby={
                                            errors.name
                                                ? "name-error"
                                                : undefined
                                        }
                                        className={inputClasses(
                                            "name"
                                        )}
                                    />
                                </div>

                                {errorMessage("name")}
                            </div>

                            {/* EMAIL */}
                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="user-email"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Email Address
                                    <span className="ml-1 text-red-500">
                                        *
                                    </span>
                                </label>

                                <div className="relative">
                                    {fieldIcon("email")}

                                    <input
                                        id="user-email"
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={loading}
                                        autoComplete="email"
                                        placeholder="staff@example.com"
                                        aria-invalid={Boolean(
                                            touched.email &&
                                                errors.email
                                        )}
                                        aria-describedby={
                                            errors.email
                                                ? "email-error"
                                                : undefined
                                        }
                                        className={inputClasses(
                                            "email"
                                        )}
                                    />
                                </div>

                                {errorMessage("email")}
                            </div>

                            {/* ROLE */}
                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="user-role"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    User Role
                                    <span className="ml-1 text-red-500">
                                        *
                                    </span>
                                </label>

                                <div className="relative">
                                    {fieldIcon("role")}

                                    <select
                                        id="user-role"
                                        name="role"
                                        value={form.role}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={loading}
                                        aria-invalid={Boolean(
                                            touched.role &&
                                                errors.role
                                        )}
                                        aria-describedby={
                                            errors.role
                                                ? "role-error"
                                                : undefined
                                        }
                                        className={`${inputClasses(
                                            "role"
                                        )} appearance-none`}
                                    >
                                        <option value="">
                                            Select a role
                                        </option>

                                        <option value="Super Admin">
                                            Super Admin
                                        </option>

                                        <option value="Admin">
                                            Admin
                                        </option>

                                        <option value="Editor">
                                            Editor
                                        </option>
                                    </select>

                                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                                        ▼
                                    </span>
                                </div>

                                {errorMessage("role")}

                                <div className="mt-2 flex items-start gap-2 rounded-xl bg-blue-50 px-3 py-2.5 text-xs leading-5 text-blue-700">
                                    <FaInfoCircle className="mt-0.5 shrink-0" />

                                    <span>
                                        Choose the level of access
                                        this staff member should
                                        have in the administration
                                        system.
                                    </span>
                                </div>
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label
                                    htmlFor="user-password"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Password
                                    {!isEditMode && (
                                        <span className="ml-1 text-red-500">
                                            *
                                        </span>
                                    )}
                                </label>

                                <div className="relative">
                                    {fieldIcon("password")}

                                    <input
                                        id="user-password"
                                        name="password"
                                        type="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={loading}
                                        autoComplete="new-password"
                                        placeholder={
                                            isEditMode
                                                ? "Leave blank to keep"
                                                : "Minimum 8 characters"
                                        }
                                        aria-invalid={Boolean(
                                            touched.password &&
                                                errors.password
                                        )}
                                        aria-describedby={
                                            errors.password
                                                ? "password-error"
                                                : undefined
                                        }
                                        className={inputClasses(
                                            "password"
                                        )}
                                    />
                                </div>

                                {errorMessage("password")}

                                <p className="mt-2 text-[11px] leading-4 text-slate-400">
                                    {isEditMode
                                        ? "Only enter a password if you want to change it."
                                        : "Use at least 8 characters."}
                                </p>
                            </div>

                            {/* CONFIRM PASSWORD */}
                            <div>
                                <label
                                    htmlFor="user-password-confirmation"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Confirm Password
                                    {!isEditMode && (
                                        <span className="ml-1 text-red-500">
                                            *
                                        </span>
                                    )}
                                </label>

                                <div className="relative">
                                    {fieldIcon(
                                        "password_confirmation"
                                    )}

                                    <input
                                        id="user-password-confirmation"
                                        name="password_confirmation"
                                        type="password"
                                        value={
                                            form.password_confirmation
                                        }
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={loading}
                                        autoComplete="new-password"
                                        placeholder="Repeat password"
                                        aria-invalid={Boolean(
                                            touched.password_confirmation &&
                                                errors.password_confirmation
                                        )}
                                        aria-describedby={
                                            errors.password_confirmation
                                                ? "password-confirmation-error"
                                                : undefined
                                        }
                                        className={inputClasses(
                                            "password_confirmation"
                                        )}
                                    />
                                </div>

                                {errorMessage(
                                    "password_confirmation"
                                )}

                                {form.password &&
                                    form.password_confirmation &&
                                    !errors.password_confirmation && (
                                        <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                                            <FaCheck />
                                            Passwords match
                                        </p>
                                    )}
                            </div>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="border-t border-slate-100 bg-slate-50/80 px-5 py-4 sm:px-7">
                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={handleClose}
                                disabled={loading}
                                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <FaCheck />
                                        {isEditMode
                                            ? "Save Changes"
                                            : "Create User"}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}