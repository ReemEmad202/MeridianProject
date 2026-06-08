import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { saveSession } from "../services/storage";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    saveSession({
      name: email.startsWith("admin") ? "Meridian Admin" : "Meridian Client",
      email,
      role: email.startsWith("admin") ? "admin" : "visitor",
    });
    navigate(email.startsWith("admin") ? "/admin" : "/favorites");
  };

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Welcome back</p>
        <h1>Login</h1>
        <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" />
        <input required type="password" placeholder="Password" />
        <button className="solid-button" type="submit">Login</button>
        <p className="muted">Use an email starting with admin to enter the admin area.</p>
        <Link className="text-link" to="/register">Create an account</Link>
      </form>
    </section>
  );
}
