import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaArrowLeft,
    FaArrowRight,
    FaCheckCircle,
    FaEnvelope,
    FaEye,
    FaEyeSlash,
    FaKey,
    FaLock,
    FaShieldAlt,
    FaSpinner,
    FaUser,
} from "react-icons/fa";
import api from "../../services/api";

export default function Login() {
    const navigate = useNavigate();

    const [setupRequired, setSetupRequired] = useState(false);
    const [checkingSetup, setCheckingSetup] = useState(true);

    const [mode, setMode] = useState("login");
    const [setupStep, setSetupStep] = useState(1);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    const [setupData, setSetupData] = useState({
        name: "",
        email: "",
        otp: "",
        password: "",
        password_confirmation: "",
    });

    const [verificationToken, setVerificationToken] = useState("");

    /*
     * Check whether the first Super Admin still needs to be created.
     */
    useEffect(() => {
        checkSetupStatus();
    }, []);

    const checkSetupStatus = async () => {
        try {
            setCheckingSetup(true);

            const response = await api.get("/setup/status");

            const data =
                response?.data?.data ??
                response?.data ??
                {};

            const required = Boolean(data.setup_required);

            setSetupRequired(required);

            if (required) {
                setMode("setup");
            } else {
                setMode("login");
            }
        } catch (err) {
            console.error("Setup status error:", err);

            /*
             * If the setup-status request fails, keep the normal
             * login screen available.
             */
            setMode("login");
        } finally {
            setCheckingSetup(false);
        }
    };

    const getErrorMessage = (err, fallback) => {
        const responseData = err?.response?.data;

        if (responseData?.message) {
            return responseData.message;
        }

        if (responseData?.errors) {
            const firstError = Object.values(responseData.errors)
                .flat()
                .find(Boolean);

            if (firstError) {
                return firstError;
            }
        }

        return fallback;
    };

    const handleLoginChange = (event) => {
        const { name, value } = event.target;

        setLoginData((current) => ({
            ...current,
            [name]: value,
        }));

        setError("");
        setMessage("");
    };

    const handleSetupChange = (event) => {
        const { name, value } = event.target;

        setSetupData((current) => ({
            ...current,
            [name]:
                name === "otp"
                    ? value.replace(/\D/g, "").slice(0, 6)
                    : value,
        }));

        setError("");
        setMessage("");
    };

    /*
     * Normal login.
     */
    const handleLogin = async (event) => {
        event.preventDefault();

        setError("");
        setMessage("");
        setLoading(true);

        try {
            const response = await api.post(
                "/login",
                loginData
            );

            const data =
                response?.data?.data ??
                response?.data ??
                {};

            if (data.token) {
                localStorage.setItem("token", data.token);
            }

            if (data.user) {
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );
            }

            navigate("/admin/dashboard");
        } catch (err) {
            setError(
                getErrorMessage(
                    err,
                    "Invalid email or password."
                )
            );
        } finally {
            setLoading(false);
        }
    };

    /*
     * STEP 1
     *
     * Send OTP to the email address.
     */
    const sendVerificationCode = async (event) => {
        event.preventDefault();

        setError("");
        setMessage("");

        if (!setupData.name.trim()) {
            setError("Please enter your full name.");
            return;
        }

        if (!setupData.email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        setLoading(true);

        try {
            await api.post(
                "/setup/send-verification",
                {
                    email: setupData.email.trim(),
                }
            );

            setSetupStep(2);

            setMessage(
                `A 6-digit verification code has been sent to ${setupData.email.trim()}.`
            );
        } catch (err) {
            setError(
                getErrorMessage(
                    err,
                    "Unable to send the verification code."
                )
            );
        } finally {
            setLoading(false);
        }
    };

    /*
     * STEP 2
     *
     * Verify the OTP.
     */
    const verifyEmail = async (event) => {
        event.preventDefault();

        setError("");
        setMessage("");

        if (setupData.otp.length !== 6) {
            setError("Please enter the complete 6-digit code.");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post(
                "/setup/verify-email",
                {
                    email: setupData.email.trim(),
                    otp: setupData.otp,
                }
            );

            const data =
                response?.data?.data ??
                response?.data ??
                {};

            if (!data.verified || !data.verification_token) {
                throw new Error(
                    "Email verification could not be completed."
                );
            }

            /*
             * Keep the verification token only in memory.
             *
             * It will be submitted once during account creation.
             */
            setVerificationToken(
                data.verification_token
            );

            setSetupStep(3);

            setMessage(
                "Email verified successfully. You can now create your administrator password."
            );
        } catch (err) {
            setError(
                getErrorMessage(
                    err,
                    "The verification code is invalid or expired."
                )
            );
        } finally {
            setLoading(false);
        }
    };

    /*
     * STEP 3
     *
     * Create the first Super Admin account.
     */
    const createAdministrator = async (event) => {
        event.preventDefault();

        setError("");
        setMessage("");

        if (setupData.password.length < 8) {
            setError(
                "Password must contain at least 8 characters."
            );
            return;
        }

        if (
            setupData.password !==
            setupData.password_confirmation
        ) {
            setError("The passwords do not match.");
            return;
        }

        if (!verificationToken) {
            setError(
                "Your email verification has expired. Please verify your email again."
            );
            setSetupStep(2);
            return;
        }

        setLoading(true);

        try {
            const response = await api.post(
                "/setup/super-admin",
                {
                    name: setupData.name.trim(),
                    email: setupData.email.trim(),
                    password: setupData.password,
                    password_confirmation:
                        setupData.password_confirmation,
                    verification_token: verificationToken,
                }
            );

            const data =
                response?.data?.data ??
                response?.data ??
                {};

            if (data.token) {
                localStorage.setItem("token", data.token);
            }

            if (data.user) {
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );
            }

            /*
             * The setup token is one-time-use.
             */
            setVerificationToken("");

            navigate("/admin/dashboard");
        } catch (err) {
            setError(
                getErrorMessage(
                    err,
                    "Unable to create the administrator account."
                )
            );
        } finally {
            setLoading(false);
        }
    };

    const goBackToSetupStep1 = () => {
        setError("");
        setMessage("");
        setSetupStep(1);
        setSetupData((current) => ({
            ...current,
            otp: "",
        }));
        setVerificationToken("");
    };

    const switchToLogin = () => {
        setMode("login");
        setError("");
        setMessage("");
    };

    if (checkingSetup) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
                <div className="text-center text-white">
                    <FaSpinner className="mx-auto mb-4 animate-spin text-3xl text-emerald-400" />
                    <p className="text-sm text-slate-300">
                        Preparing secure login...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 w-full max-w-md">
                {/* Brand */}
                <div className="text-center mb-7">
                    <div className="mx-auto mb-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-xl shadow-emerald-950/30">
                        <FaShieldAlt className="text-white text-2xl" />
                    </div>

                    <h1 className="text-2xl font-bold text-white">
                        ZION BUILDING
                    </h1>

                    <p className="text-sm text-slate-400 mt-1">
                        Administration Portal
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="px-6 sm:px-8 pt-7 pb-5">
                        {mode === "login" ? (
                            <>
                                <h2 className="text-2xl font-bold text-slate-900">
                                    Welcome back
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Sign in to manage your website.
                                </p>
                            </>
                        ) : (
                            <>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900">
                                            Administrator Setup
                                        </h2>

                                        <p className="text-sm text-slate-500 mt-1">
                                            Create the first secure administrator account.
                                        </p>
                                    </div>

                                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                                        <FaShieldAlt className="text-emerald-600" />
                                    </div>
                                </div>

                                {/* Progress */}
                                <div className="flex items-center gap-2 mt-6">
                                    {[1, 2, 3].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition ${
                                                setupStep >= step
                                                    ? "bg-emerald-500"
                                                    : "bg-slate-200"
                                            }`}
                                        />
                                    ))}
                                </div>

                                <div className="flex justify-between mt-2 text-[11px] text-slate-400">
                                    <span
                                        className={
                                            setupStep >= 1
                                                ? "text-emerald-600 font-semibold"
                                                : ""
                                        }
                                    >
                                        Details
                                    </span>

                                    <span
                                        className={
                                            setupStep >= 2
                                                ? "text-emerald-600 font-semibold"
                                                : ""
                                        }
                                    >
                                        Verify Email
                                    </span>

                                    <span
                                        className={
                                            setupStep >= 3
                                                ? "text-emerald-600 font-semibold"
                                                : ""
                                        }
                                    >
                                        Password
                                    </span>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Messages */}
                    {(error || message) && (
                        <div className="px-6 sm:px-8">
                            {error && (
                                <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                    {error}
                                </div>
                            )}

                            {message && (
                                <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 flex gap-2">
                                    <FaCheckCircle className="mt-0.5 shrink-0" />
                                    <span>{message}</span>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="px-6 sm:px-8 pb-8">
                        {/* =========================
                            NORMAL LOGIN
                        ========================== */}
                        {mode === "login" && (
                            <form
                                onSubmit={handleLogin}
                                className="space-y-5"
                            >
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Email address
                                    </label>

                                    <div className="relative">
                                        <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                        <input
                                            type="email"
                                            name="email"
                                            value={loginData.email}
                                            onChange={handleLoginChange}
                                            autoComplete="email"
                                            placeholder="admin@example.com"
                                            className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Password
                                    </label>

                                    <div className="relative">
                                        <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                        <input
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="password"
                                            value={loginData.password}
                                            onChange={handleLoginChange}
                                            autoComplete="current-password"
                                            placeholder="Enter your password"
                                            className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition text-sm"
                                            required
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(
                                                    (value) => !value
                                                )
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                        >
                                            {showPassword ? (
                                                <FaEyeSlash />
                                            ) : (
                                                <FaEye />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-900/20 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <FaSpinner className="animate-spin" />
                                            Signing in...
                                        </>
                                    ) : (
                                        "Sign In"
                                    )}
                                </button>
                            </form>
                        )}

                        {/* =========================
                            SETUP STEP 1
                        ========================== */}
                        {mode === "setup" &&
                            setupStep === 1 && (
                                <form
                                    onSubmit={
                                        sendVerificationCode
                                    }
                                    className="space-y-5"
                                >
                                    <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-800">
                                        <p className="font-semibold mb-1">
                                            Secure first-time setup
                                        </p>

                                        <p className="text-emerald-700 leading-relaxed">
                                            Your email must be verified before the first administrator account can be created.
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            Full name
                                        </label>

                                        <div className="relative">
                                            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                            <input
                                                type="text"
                                                name="name"
                                                value={
                                                    setupData.name
                                                }
                                                onChange={
                                                    handleSetupChange
                                                }
                                                autoComplete="name"
                                                placeholder="Your full name"
                                                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition text-sm"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            Email address
                                        </label>

                                        <div className="relative">
                                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                            <input
                                                type="email"
                                                name="email"
                                                value={
                                                    setupData.email
                                                }
                                                onChange={
                                                    handleSetupChange
                                                }
                                                autoComplete="email"
                                                placeholder="your@email.com"
                                                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition text-sm"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-900/20 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <FaSpinner className="animate-spin" />
                                                Sending code...
                                            </>
                                        ) : (
                                            <>
                                                Send Verification Code
                                                <FaArrowRight />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}

                        {/* =========================
                            SETUP STEP 2
                        ========================== */}
                        {mode === "setup" &&
                            setupStep === 2 && (
                                <form
                                    onSubmit={verifyEmail}
                                    className="space-y-5"
                                >
                                    <div className="text-center py-2">
                                        <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4">
                                            <FaEnvelope className="text-emerald-600 text-xl" />
                                        </div>

                                        <h3 className="font-bold text-slate-900">
                                            Check your email
                                        </h3>

                                        <p className="text-sm text-slate-500 mt-1">
                                            Enter the 6-digit code sent to
                                        </p>

                                        <p className="font-semibold text-slate-800 text-sm mt-1 break-all">
                                            {setupData.email}
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2 text-center">
                                            Verification code
                                        </label>

                                        <div className="relative">
                                            <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                            <input
                                                type="text"
                                                inputMode="numeric"
                                                autoComplete="one-time-code"
                                                name="otp"
                                                value={
                                                    setupData.otp
                                                }
                                                onChange={
                                                    handleSetupChange
                                                }
                                                maxLength={6}
                                                placeholder="000000"
                                                className="w-full pl-11 pr-4 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition text-center text-2xl font-bold tracking-[0.5em]"
                                                required
                                            />
                                        </div>

                                        <p className="text-xs text-slate-400 text-center mt-2">
                                            The code expires after 10 minutes.
                                        </p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={
                                            loading ||
                                            setupData.otp.length !==
                                                6
                                        }
                                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-900/20 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <FaSpinner className="animate-spin" />
                                                Verifying...
                                            </>
                                        ) : (
                                            <>
                                                Verify Email
                                                <FaCheckCircle />
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={
                                            goBackToSetupStep1
                                        }
                                        className="w-full py-3 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition flex items-center justify-center gap-2"
                                    >
                                        <FaArrowLeft />
                                        Change email
                                    </button>
                                </form>
                            )}

                        {/* =========================
                            SETUP STEP 3
                        ========================== */}
                        {mode === "setup" &&
                            setupStep === 3 && (
                                <form
                                    onSubmit={
                                        createAdministrator
                                    }
                                    className="space-y-5"
                                >
                                    <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4 flex gap-3">
                                        <FaCheckCircle className="text-emerald-600 mt-0.5 shrink-0" />

                                        <div>
                                            <p className="text-sm font-semibold text-emerald-800">
                                                Email verified
                                            </p>

                                            <p className="text-xs text-emerald-700 mt-1 break-all">
                                                {setupData.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            Create password
                                        </label>

                                        <div className="relative">
                                            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                            <input
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                name="password"
                                                value={
                                                    setupData.password
                                                }
                                                onChange={
                                                    handleSetupChange
                                                }
                                                autoComplete="new-password"
                                                placeholder="At least 8 characters"
                                                className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition text-sm"
                                                required
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword(
                                                        (value) =>
                                                            !value
                                                    )
                                                }
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                            >
                                                {showPassword ? (
                                                    <FaEyeSlash />
                                                ) : (
                                                    <FaEye />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            Confirm password
                                        </label>

                                        <div className="relative">
                                            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                            <input
                                                type={
                                                    showConfirmPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                name="password_confirmation"
                                                value={
                                                    setupData.password_confirmation
                                                }
                                                onChange={
                                                    handleSetupChange
                                                }
                                                autoComplete="new-password"
                                                placeholder="Repeat your password"
                                                className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition text-sm"
                                                required
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowConfirmPassword(
                                                        (value) =>
                                                            !value
                                                    )
                                                }
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                            >
                                                {showConfirmPassword ? (
                                                    <FaEyeSlash />
                                                ) : (
                                                    <FaEye />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                                        <p className="text-xs text-slate-500 leading-relaxed">
                                            Your administrator account will receive full management access to the Zion Building administration dashboard.
                                        </p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-900/20 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <FaSpinner className="animate-spin" />
                                                Creating account...
                                            </>
                                        ) : (
                                            <>
                                                Create Administrator Account
                                                <FaArrowRight />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}

                        {/* Login/setup footer */}
                        {mode === "login" &&
                            setupRequired && (
                                <div className="mt-6 text-center border-t border-slate-100 pt-5">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setMode("setup")
                                        }
                                        className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                                    >
                                        First-time administrator setup
                                    </button>
                                </div>
                            )}

                        {mode === "setup" &&
                            setupStep === 1 && (
                                <div className="mt-6 text-center border-t border-slate-100 pt-5">
                                    <button
                                        type="button"
                                        onClick={switchToLogin}
                                        className="text-sm text-slate-500 hover:text-slate-700 flex items-center justify-center gap-2 mx-auto"
                                    >
                                        <FaArrowLeft />
                                        Back to login
                                    </button>
                                </div>
                            )}
                    </div>
                </div>

                <p className="text-center text-xs text-slate-500 mt-6">
                    © {new Date().getFullYear()} Zion Building & Plumbing Technology
                </p>
            </div>
        </div>
    );
}