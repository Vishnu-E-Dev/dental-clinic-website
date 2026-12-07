"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import { consoleRoutes } from "@/config/console-routes";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";
import { useAuth, mapAuthError } from "@/components/auth/auth-provider";
import { AuthApiError } from "@/lib/auth/auth-client";

export function ConsoleLoginPage() {
  const { login, isAuthenticated } = useAuth();
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Enter your work email and password to continue.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setPending(true);
    try {
      await login({ email: email.trim(), password, rememberMe: remember });
    } catch (err) {
      if (err instanceof AuthApiError && err.status === 403) {
        setError("This administrator account is inactive. Contact your clinic lead.");
      } else if (err instanceof AuthApiError && err.status === 429) {
        setError("Too many sign-in attempts. Wait a few minutes and restart the backend if you're developing locally.");
      } else if (err instanceof AuthApiError && err.status === 0) {
        setError("Cannot reach the API. Start the backend with npm run dev in the backend folder.");
      } else {
        setError(mapAuthError(err));
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="admin-liquid-login relative flex min-h-dvh items-center overflow-hidden">
      <style>{loginStyles}</style>

      <div className="admin-liquid-login__sky" aria-hidden />
      <div className="admin-liquid-login__vignette" aria-hidden />
      <div className="admin-liquid-login__glow admin-liquid-login__glow--tl" aria-hidden />
      <div className="admin-liquid-login__glow admin-liquid-login__glow--br" aria-hidden />
      <div className="admin-liquid-login__glow admin-liquid-login__glow--mid" aria-hidden />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-center px-5 py-12 lg:px-12 xl:px-16">
        {/* Centered glass card */}
        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[440px] lg:max-w-[460px]"
        >
          <div className="admin-liquid-login__card relative overflow-hidden rounded-[1.25rem] px-8 py-9 sm:px-9 sm:py-10">
            <div className="admin-liquid-login__card-rim" aria-hidden />
            <div className="admin-liquid-login__card-shine" aria-hidden />
            <div className="admin-liquid-login__card-sweep" aria-hidden />

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <MiniToothMark />
                <p className="font-heading text-[1.05rem] font-semibold tracking-[-0.02em] text-white">
                  {brandConfig.shortName}{" "}
                  <span className="font-medium tracking-[0.12em] text-white/90 uppercase">
                    Clinic
                  </span>
                </p>
              </div>

              <h2 className="font-heading mt-8 text-[1.85rem] font-bold tracking-[-0.03em] text-white">
                Welcome back
              </h2>
              <div className="mt-2.5 h-[3px] w-12 rounded-full bg-[linear-gradient(90deg,#67e8f9,#38bdf8,#818cf8)]" />
              <p className="mt-3 text-[0.92rem] text-white/60">
                Sign in to access your clinic admin panel.
              </p>

              <form className="mt-8 space-y-[1.05rem]" onSubmit={onSubmit} noValidate>
                <GlassField
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  placeholder="Email address"
                  value={email}
                  onChange={setEmail}
                  invalid={Boolean(error)}
                  icon={<Mail className="size-[1.05rem]" strokeWidth={1.75} aria-hidden />}
                />

                <GlassField
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Password"
                  value={password}
                  onChange={setPassword}
                  invalid={Boolean(error)}
                  icon={
                    <LockKeyhole className="size-[1.05rem]" strokeWidth={1.75} aria-hidden />
                  }
                  trailing={
                    <button
                      type="button"
                      className="rounded-md p-1 text-white/55 transition-colors hover:text-white"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="size-[1.05rem]" strokeWidth={1.75} />
                      ) : (
                        <Eye className="size-[1.05rem]" strokeWidth={1.75} />
                      )}
                    </button>
                  }
                />

                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <label className="flex cursor-pointer items-center gap-2.5 text-[0.9rem] text-white/80">
                    <span className="admin-liquid-login__check">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                      />
                      <span aria-hidden />
                    </span>
                    Remember Me
                  </label>
                  <button
                    type="button"
                    disabled
                    title="Password recovery is not available yet"
                    className="cursor-not-allowed text-[0.9rem] font-medium text-cyan-300/50"
                  >
                    Forgot Password? (coming soon)
                  </button>
                </div>

                <AnimatePresence>
                  {error ? (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="rounded-xl border border-red-400/35 bg-red-500/15 px-3 py-2 text-sm text-red-200"
                      role="alert"
                    >
                      {error}
                    </motion.p>
                  ) : null}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={pending}
                  className={cn(
                    "admin-liquid-login__cta group mt-1 flex h-[3.15rem] w-full items-center justify-center gap-2 rounded-[0.9rem]",
                    "text-[1.02rem] font-semibold text-white",
                    "disabled:cursor-not-allowed disabled:opacity-70",
                  )}
                >
                  {pending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Signing in…
                    </>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          <p className="mt-5 text-center text-sm text-white/45">
            <Link href={routes.home} className="transition-colors hover:text-white/80">
              Back to website
            </Link>
          </p>
        </motion.section>
      </div>
    </div>
  );
}

function GlassField({
  id,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  invalid,
  icon,
  trailing,
}: {
  id: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  invalid?: boolean;
  icon: React.ReactNode;
  trailing?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "admin-liquid-login__field flex h-[3.15rem] items-center gap-3 rounded-[0.9rem] px-4",
        invalid && "admin-liquid-login__field--invalid",
      )}
    >
      <span className="text-white/55">{icon}</span>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={invalid}
        className="admin-login-field h-full w-full border-0 bg-transparent text-[0.95rem] text-white shadow-none ring-0 ring-offset-0 outline-none placeholder:text-white/40 focus:border-0 focus:shadow-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
      />
      {trailing}
    </div>
  );
}

function MiniToothMark() {
  return (
    <svg width="28" height="30" viewBox="0 0 28 30" fill="none" aria-hidden>
      <path
        d="M14 2.5c-5.2 0-9.2 3.8-9.2 9.2 0 3.8 1.8 6.5 4 9.5 1.6 2.2 3.2 4.4 4 6.8.3.9 1.6.9 1.9 0 .8-2.4 2.4-4.6 4-6.8 2.2-3 4-5.7 4-9.5C22.7 6.3 18.7 2.5 14 2.5Z"
        stroke="url(#miniTooth)"
        strokeWidth="1.8"
        fill="rgba(56,189,248,0.12)"
      />
      <defs>
        <linearGradient id="miniTooth" x1="5" y1="2" x2="23" y2="28">
          <stop stopColor="#e0f2fe" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const loginStyles = `
  .admin-liquid-login {
    color: #fff;
  }

  .admin-liquid-login__sky {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 55% 50% at 50% 42%, rgb(37 99 235 / 0.22), transparent 62%),
      radial-gradient(ellipse 45% 40% at 18% 22%, rgb(34 211 238 / 0.16), transparent 55%),
      radial-gradient(ellipse 50% 45% at 88% 78%, rgb(129 140 248 / 0.2), transparent 58%),
      linear-gradient(160deg, #020617 0%, #0a1a38 26%, #122a55 52%, #1a1640 78%, #0b1f3f 100%);
  }

  .admin-liquid-login__vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 75% 70% at 50% 50%, transparent 40%, rgb(2 6 23 / 0.55) 100%);
    pointer-events: none;
  }

  .admin-liquid-login__glow {
    position: absolute;
    border-radius: 9999px;
    filter: blur(80px);
    pointer-events: none;
  }
  .admin-liquid-login__glow--tl {
    width: 30rem; height: 30rem; top: -10rem; left: -4rem;
    background: rgb(56 189 248 / 0.2);
  }
  .admin-liquid-login__glow--br {
    width: 34rem; height: 34rem; right: -10rem; bottom: -12rem;
    background: rgb(99 102 241 / 0.22);
  }
  .admin-liquid-login__glow--mid {
    width: 22rem; height: 22rem; top: 38%; left: 42%;
    background: rgb(14 165 233 / 0.1);
  }

  .admin-liquid-login h1,
  .admin-liquid-login h2,
  .admin-liquid-login p {
    color: inherit;
  }

  .admin-liquid-login__card {
    background: linear-gradient(
      160deg,
      rgb(30 58 110 / 0.38) 0%,
      rgb(15 23 42 / 0.48) 42%,
      rgb(49 46 129 / 0.28) 100%
    );
    border: 1px solid rgb(186 230 253 / 0.35);
    box-shadow:
      0 0 0 1px rgb(167 139 250 / 0.12) inset,
      0 1px 0 rgb(255 255 255 / 0.22) inset,
      0 0 60px rgb(34 211 238 / 0.18),
      0 30px 90px rgb(2 6 23 / 0.55);
    backdrop-filter: blur(36px) saturate(1.45);
    -webkit-backdrop-filter: blur(36px) saturate(1.45);
  }

  .admin-liquid-login__card-rim {
    pointer-events: none;
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(
      135deg,
      rgb(255 255 255 / 0.55) 0%,
      rgb(103 232 249 / 0.35) 22%,
      rgb(148 163 184 / 0.08) 48%,
      rgb(167 139 250 / 0.35) 78%,
      rgb(255 255 255 / 0.2) 100%
    );
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }

  .admin-liquid-login__card-shine {
    pointer-events: none;
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, rgb(255 255 255 / 0.14) 0%, transparent 26%),
      linear-gradient(125deg, rgb(255 255 255 / 0.1) 0%, transparent 36%);
  }

  .admin-liquid-login__card-sweep {
    pointer-events: none;
    position: absolute;
    inset: -50% -70%;
    background: linear-gradient(
      105deg,
      transparent 42%,
      rgb(255 255 255 / 0.16) 49%,
      rgb(103 232 249 / 0.12) 52%,
      transparent 58%
    );
    animation: adminCardSweep 8s ease-in-out infinite;
  }

  .admin-liquid-login__field {
    background: transparent;
    border: 1px solid rgb(255 255 255 / 0.16);
    transition: border-color .2s ease, box-shadow .2s ease;
  }
  .admin-liquid-login__field:focus-within {
    border-color: rgb(103 232 249 / 0.45);
    box-shadow: none;
    background: transparent;
  }
  .admin-login-field,
  .admin-login-field:focus,
  .admin-login-field:focus-visible,
  .admin-login-field:active {
    outline: none !important;
    box-shadow: none !important;
    -webkit-tap-highlight-color: transparent;
  }
  .admin-liquid-login__field--invalid {
    border-color: rgb(248 113 113 / 0.55);
  }

  .admin-liquid-login__check {
    position: relative;
    display: inline-flex;
    width: 1.05rem;
    height: 1.05rem;
  }
  .admin-liquid-login__check input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }
  .admin-liquid-login__check span {
    width: 100%;
    height: 100%;
    border-radius: 0.28rem;
    border: 1.5px solid rgb(103 232 249 / 0.65);
    background: rgb(8 15 35 / 0.5);
    box-shadow: 0 0 8px rgb(34 211 238 / 0.15);
  }
  .admin-liquid-login__check input:checked + span {
    background: linear-gradient(135deg, #22d3ee, #3b82f6);
    border-color: transparent;
  }
  .admin-liquid-login__check input:checked + span::after {
    content: "";
    position: absolute;
    left: 0.28rem;
    top: 0.08rem;
    width: 0.28rem;
    height: 0.55rem;
    border: solid white;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }

  .admin-liquid-login__cta {
    background: linear-gradient(90deg, #06b6d4 0%, #2563eb 48%, #22d3ee 100%);
    box-shadow: 0 10px 34px rgb(14 165 233 / 0.4), 0 0 24px rgb(34 211 238 / 0.2);
    transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
  }
  .admin-liquid-login__cta:hover:not(:disabled) {
    filter: brightness(1.07);
    box-shadow: 0 14px 42px rgb(34 211 238 / 0.48);
    transform: translateY(-1px);
  }

  .admin-login-field:-webkit-autofill,
  .admin-login-field:-webkit-autofill:hover,
  .admin-login-field:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0 1000px transparent inset !important;
    -webkit-text-fill-color: #f8fafc !important;
    caret-color: #f8fafc;
    transition: background-color 99999s ease-out;
  }

  @keyframes adminCardSweep {
    0%, 40% { transform: translateX(-35%) translateY(12%) rotate(8deg); opacity: 0; }
    52% { opacity: .85; }
    72%, 100% { transform: translateX(40%) translateY(-10%) rotate(8deg); opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .admin-liquid-login__card-sweep {
      animation: none !important;
    }
  }
`;
