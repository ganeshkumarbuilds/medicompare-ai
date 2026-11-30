import AccountIntro from "../components/AccountIntro";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL as API_URL } from "../config";
import { fetchWithRetry } from "../utils/fetchWithRetry";

function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        try {
            setLoading(true);

            await fetchWithRetry(
                `${API_URL}/api/user/auth/forgot-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email.trim()
                    })
                },
                { retries: 2, timeout: 45000, retryDelay: 3000 }
            );

            /*
             * Always show success, regardless of whether the
             * email exists, to avoid leaking account information.
             */
            setSubmitted(true);

        } catch (err) {
            console.error("Forgot password request failed:", err);

            setError(
                "Something went wrong. Please try again."
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="account-layout">
            <AccountIntro />

            <div className="w-full max-w-[576px] rounded-[24px] border border-ink-200 bg-white px-12 py-16 shadow-sm">

                <div className="text-center">

                    <h1 className="text-[36px] font-medium tracking-tight text-ink-900">
                        Forgot password
                    </h1>

                    <p className="mt-3 text-[18px] text-ink-500">
                        Enter your email and we'll send you a link to reset your password.
                    </p>

                </div>

                {submitted ? (

                    <div className="mt-10 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-center text-sm text-green-700">
                        If an account exists for that email, a reset link has been sent. Check your inbox.
                    </div>

                ) : (

                    <form
                        onSubmit={handleSubmit}
                        className="mt-10"
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                setError("");
                            }}
                            placeholder="Email id"
                            autoComplete="email"
                            className="h-[64px] w-full rounded-full border border-ink-200 bg-white px-7 text-[18px] text-ink-700 outline-none transition placeholder:text-ink-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                        />

                        {error && (
                            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-6 h-[60px] w-full rounded-full bg-brand-500 text-[20px] font-normal text-white shadow-sm transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Sending..." : "Send reset link"}
                        </button>
                    </form>

                )}

                <p className="mt-8 text-center text-[18px] text-ink-500">
                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="text-brand-500 transition hover:text-brand-700"
                    >
                        ← Back to login
                    </button>
                </p>

            </div>

        </div>
    );
}

export default ForgotPassword;