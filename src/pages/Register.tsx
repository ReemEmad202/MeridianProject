import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { saveSession } from "../services/storage";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "" });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    saveSession({ ...form, role: "visitor" });
    navigate("/favorites");
  };

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Client access</p>
        <h1>Register</h1>
        <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Full name" />
        <input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email address" />
        <input required type="password" placeholder="Password" />
        <button className="solid-button" type="submit">Create account</button>
        <Link className="text-link" to="/login">Already have an account?</Link>
      </form>
    </section>
  );
}
