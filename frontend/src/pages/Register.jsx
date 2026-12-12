import React,{useState} from 'react'
import {registerUser} from '../redux/slices/authSlice'
import { useDispatch } from 'react-redux'
import { useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { mergeCart } from '../redux/slices/cartSlice'
import AuthLayout, { Field, FormError, PasswordField, Requirement, SubmitButton } from '../components/Common/AuthLayout'
import { EMAIL_PATTERN, PASSWORD_MIN, friendlyAuthError } from '../utils/authErrors'




const Register = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    // Only show errors from this page's own submit, not a stale one from log in
    const [submitted, setSubmitted] = useState(false)
    // Field errors show once a field has been left, or after a submit attempt
    const [touched, setTouched] = useState({})
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location=useLocation();
    const{user,guestId,loading,error}=useSelector((state)=>state.auth);
    const{cart}=useSelector((state)=>state.cart);

    //Get the redirect path from the location state or default to '/checkout'
    const redirect=new URLSearchParams(location.search).get("redirect") || "/";
    const isCheckoutRedirect = redirect.includes("checkout");
    useEffect(() => {
        if(user){
            if(cart?.products?.length > 0 && guestId){
                dispatch(mergeCart({guestId,user})).then(() => {
                    navigate(isCheckoutRedirect ? "/checkout" : "/");
                });
            }else{
               navigate(isCheckoutRedirect ? "/checkout" : "/");
        }
    }
},[user, cart, guestId, navigate,isCheckoutRedirect, dispatch]);

    const passwordLongEnough = password.length >= PASSWORD_MIN;
    const errors = {
        name: !name.trim() ? "Enter your name." : null,
        email: !email.trim() ? "Enter your email." : !EMAIL_PATTERN.test(email) ? "Enter an email like you@example.com." : null,
        password: !passwordLongEnough ? `Use at least ${PASSWORD_MIN} characters.` : null,
    };
    const show = (field) => (touched[field] ? errors[field] : null);
    const touch = (field) => () => setTouched((t) => ({ ...t, [field]: true }));
    const edit = (setter) => (e) => { setter(e.target.value); setSubmitted(false); };

    const handleSubmit=(e)=>{
        e.preventDefault();
        setTouched({ name: true, email: true, password: true });
        const firstInvalid = ["name", "email", "password"].find((f) => errors[f]);
        if (firstInvalid) {
            document.getElementById(firstInvalid)?.focus();
            return;
        }
        setSubmitted(true);
        dispatch(registerUser({ name: name.trim(), email: email.trim(), password }))
    }
  return (
    <AuthLayout
        title="Join Rabbit"
        subtitle="Save your details, track orders and check out in seconds."
        redirect={redirect}
    >
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Field id="name" label="Name" error={show("name")}>
                {(aria) => (
                    <input id="name" type="text" autoComplete="name" value={name}
                        onChange={edit(setName)} onBlur={touch("name")} placeholder="Your full name"
                        className={`field ${show("name") ? "border-umbrella focus:border-umbrella" : ""}`} {...aria} />
                )}
            </Field>
            <Field id="email" label="Email" error={show("email")}>
                {(aria) => (
                    <input id="email" type="email" autoComplete="email" inputMode="email" value={email}
                        onChange={edit(setEmail)} onBlur={touch("email")} placeholder="you@example.com"
                        className={`field ${show("email") ? "border-umbrella focus:border-umbrella" : ""}`} {...aria} />
                )}
            </Field>
            <Field
                id="password"
                label="Password"
                error={show("password")}
                hint={<Requirement met={passwordLongEnough}>At least {PASSWORD_MIN} characters</Requirement>}
            >
                {(aria) => (
                    <PasswordField id="password" autoComplete="new-password" value={password}
                        onChange={edit(setPassword)} onBlur={touch("password")} placeholder="Choose a password"
                        invalid={!!show("password")} {...aria} />
                )}
            </Field>
            <FormError error={submitted && !loading ? friendlyAuthError(error) : null} redirect={redirect} />
            <SubmitButton loading={loading} loadingText="Creating account…">Create account</SubmitButton>
        </form>
    </AuthLayout>
  )
}

export default Register
