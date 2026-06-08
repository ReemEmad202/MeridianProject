import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { saveInquiry } from "../services/storage";

interface Props {
  propertyId?: string;
  compact?: boolean;
}

export default function InquiryForm({ propertyId, compact }: Props) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const update = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    saveInquiry({ ...form, propertyId });
    setSent(true);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  if (sent) {
    return (
      <div className="success-box">
        <strong>Inquiry received.</strong>
        <p>A Meridian advisor will follow up shortly.</p>
      </div>
    );
  }

  return (
    <form className={`form-grid ${compact ? "compact-form" : ""}`} onSubmit={submit}>
      <input required value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Full name" />
      <input required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="Email address" />
      <input required value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="Phone number" />
      <textarea required value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="Tell us what you are looking for" />
      <button className="solid-button" type="submit">
        <Send size={17} /> Send inquiry
      </button>
    </form>
  );
}
