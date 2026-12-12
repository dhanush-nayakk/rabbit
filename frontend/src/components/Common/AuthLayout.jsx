import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { HiCheck, HiExclamationCircle } from "react-icons/hi2";

// Log in and sign up live in the same world as the home hero: the icy
// blue backdrop with the big wordmark, and one quiet glass card on top.
const AuthLayout = ({ title, subtitle, redirect, children }) => {
  const { pathname } = useLocation();
  const onRegister = pathname.startsWith("/register");
  const query = `?redirect=${encodeURIComponent(redirect)}`;
  const cartCount = useSelector(
    (state) => state.cart.cart?.products?.reduce((n, p) => n + (p.quantity || 0), 0) || 0
  );

  const tab = (active) =>
    `relative z-10 flex-1 rounded-full py-2.5 text-center text-[15px] font-semibold transition-colors duration-300 ${
      active ? "text-white" : "text-slate hover:text-harbor"
    }`;

  return (
    <section className="relative isolate flex min-h-[calc(100svh-101px)] items-center justify-center overflow-hidden bg-[radial-gradient(120%_90%_at_50%_30%,#F1F8FD_0%,#C4DDF0_40%,#8DB4D8_78%,#6E9CC6_100%)] px-4 pb-28 pt-10 md:min-h-[calc(100svh-109px)] md:pb-40 md:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 -z-10 h-[26rem] w-[26rem] rounded-full bg-white/60 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#5D93C7]/40 blur-3xl" />
      <p
        aria-hidden="true"
        className="hero-wordmark font-display pointer-events-none absolute bottom-[-0.14em] left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-[30vw] leading-none tracking-[-0.04em] md:text-[min(24vw,22rem)]"
      >
        Rabbit
      </p>

      <div className="w-full max-w-[28rem] animate-rise rounded-[2rem] border border-white/70 bg-white/[0.88] p-2 shadow-[0_40px_80px_-40px_rgba(18,48,74,0.6)] backdrop-blur-xl">
        {/* The switch: a pill slides to whichever page is open */}
        <nav aria-label="Account" className="relative flex rounded-full bg-harbor/[0.06] p-1">
          <span
            aria-hidden="true"
            className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-harbor shadow-sm transition-transform duration-300 ease-out ${
              onRegister ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <NavLink to={`/login${query}`} replace className={tab(!onRegister)}>
            Log in
          </NavLink>
          <NavLink to={`/register${query}`} replace className={tab(onRegister)}>
            Create account
          </NavLink>
        </nav>

        <div className="px-5 pb-6 pt-8 md:px-7 md:pb-8">
          <h1 className="font-display text-[2rem] leading-none text-harbor md:text-[2.4rem]">{title}</h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-slate">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>

        {cartCount > 0 && (
          <p className="rounded-[1.5rem] bg-mist px-5 py-3.5 text-sm leading-relaxed text-harbor md:px-7">
            Your {cartCount} cart {cartCount === 1 ? "item moves" : "items move"} to your account.
          </p>
        )}
      </div>
    </section>
  );
};

// Label, input, and either a hint or an error underneath, wired up for screen readers.
export const Field = ({ id, label, error, hint, children }) => {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children({ "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-umbrella">
          <HiExclamationCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : (
        hint && (
          <div id={`${id}-hint`} className="mt-1.5 text-sm text-slate">
            {hint}
          </div>
        )
      )}
    </div>
  );
};

// A rule that ticks itself off as the person types.
export const Requirement = ({ met, children }) => (
  <span className={`flex items-center gap-1.5 transition-colors duration-200 ${met ? "text-harbor" : "text-slate"}`}>
    <span
      className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors duration-200 ${
        met ? "border-harbor bg-harbor text-white" : "border-slate/50"
      }`}
    >
      {met && <HiCheck className="h-3 w-3" aria-hidden="true" />}
    </span>
    {children}
    <span className="sr-only">{met ? "(done)" : "(not yet)"}</span>
  </span>
);

export const PasswordField = ({ id, value, onChange, onBlur, autoComplete, placeholder, invalid, ...aria }) => {
  const [visible, setVisible] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const checkCaps = (e) => setCapsLock(e.getModifierState?.("CapsLock") ?? false);

  return (
    <>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          onKeyDown={checkCaps}
          onKeyUp={checkCaps}
          onBlur={(e) => {
            setCapsLock(false);
            onBlur?.(e);
          }}
          placeholder={placeholder}
          className={`field pr-20 ${invalid ? "border-umbrella focus:border-umbrella" : ""}`}
          {...aria}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
          aria-controls={id}
          className="absolute inset-y-1.5 right-1.5 rounded-lg px-3 text-sm font-semibold text-slate transition-colors hover:bg-mist hover:text-harbor"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {capsLock && (
        <p className="mt-1.5 text-sm text-harbor" role="status">
          Caps Lock is on.
        </p>
      )}
    </>
  );
};

// The server's answer, with a way forward when there is one.
export const FormError = ({ error, redirect }) =>
  error && (
    <div role="alert" className="flex gap-2.5 rounded-xl bg-umbrella-50 px-4 py-3 text-sm leading-relaxed text-umbrella">
      <HiExclamationCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>
        {error.text}
        {error.action === "login" && (
          <>
            {" "}
            <Link
              to={`/login?redirect=${encodeURIComponent(redirect)}`}
              replace
              className="font-semibold underline underline-offset-2"
            >
              Log in instead
            </Link>
          </>
        )}
      </p>
    </div>
  );

export const SubmitButton = ({ loading, children, loadingText }) => (
  <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base">
    {loading && (
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
    )}
    {loading ? loadingText : children}
  </button>
);

export default AuthLayout;
