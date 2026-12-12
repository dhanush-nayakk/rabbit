import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { loginUser } from '../redux/slices/authSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { mergeCart } from '../redux/slices/cartSlice'
import AuthLayout, { Field, FormError, PasswordField, SubmitButton } from '../components/Common/AuthLayout'
import { EMAIL_PATTERN, friendlyAuthError } from '../utils/authErrors'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    // Only show errors from this page's own submit, not a stale one from sign up
    const [submitted, setSubmitted] = useState(false)
    // Field errors show once a field has been left, or after a submit attempt
    const [touched, setTouched] = useState({})
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { user, guestId, loading, error } = useSelector((state) => state.auth);
    const { cart } = useSelector((state) => state.cart);

    //Get the redirect path from the location state or default to '/checkout'
    const redirect = new URLSearchParams(location.search).get("redirect") || "/";
    const isCheckoutRedirect = redirect.includes("checkout");
    useEffect(() => {
        if (user) {
            if (cart?.products?.length > 0 && guestId) {
                dispatch(mergeCart({ guestId, user })).then(() => {
                    navigate(isCheckoutRedirect ? "/checkout" : "/");
                });
            } else {
                navigate(isCheckoutRedirect ? "/checkout" : "/");
            }
        }
    }, [user, cart, guestId, navigate, isCheckoutRedirect, dispatch]);
    const errors = {
        email: !email.trim() ? "Enter your email." : !EMAIL_PATTERN.test(email) ? "Enter an email like you@example.com." : null,
        password: !password ? "Enter your password." : null,
    };
    const show = (field) => (touched[field] ? errors[field] : null);
    const touch = (field) => () => setTouched((t) => ({ ...t, [field]: true }));
    const edit = (setter) => (e) => { setter(e.target.value); setSubmitted(false); };

    const handleSubmit = (e) => {
        e.preventDefault();
        setTouched({ email: true, password: true });
        const firstInvalid = ["email", "password"].find((f) => errors[f]);
        if (firstInvalid) {
            document.getElementById(firstInvalid)?.focus();
            return;
        }
        setSubmitted(true);
        dispatch(loginUser({ email: email.trim(), password }))
    };



return (
    <AuthLayout
        title="Welcome back"
        subtitle="Log in to check out faster and track your orders."
        redirect={redirect}
    >
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Field id="email" label="Email" error={show("email")}>
                {(aria) => (
                    <input id="email" type="email" autoComplete="email" inputMode="email" value={email}
                        onChange={edit(setEmail)} onBlur={touch("email")} placeholder="you@example.com"
                        className={`field ${show("email") ? "border-umbrella focus:border-umbrella" : ""}`} {...aria} />
                )}
            </Field>
            <Field id="password" label="Password" error={show("password")}>
                {(aria) => (
                    <PasswordField id="password" autoComplete="current-password" value={password}
                        onChange={edit(setPassword)} onBlur={touch("password")} placeholder="Your password"
                        invalid={!!show("password")} {...aria} />
                )}
            </Field>
            <FormError error={submitted && !loading ? friendlyAuthError(error) : null} redirect={redirect} />
            <SubmitButton loading={loading} loadingText="Logging in…">Log in</SubmitButton>
        </form>
    </AuthLayout>
)
}

export default Login
