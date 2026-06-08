import { CalendarCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { getProperties, saveInquiry } from "../services/storage";

export default function ScheduleVisit() {
  const properties = getProperties();
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    propertyId: properties[0]?.id ?? "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const update = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const property = properties.find((item) => item.id === form.propertyId);
    saveInquiry({
      propertyId: form.propertyId,
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: `Visit request for ${property?.title ?? "selected property"} on ${form.date} at ${form.time}. ${form.notes}`,
    });
    setSent(true);
    setForm({ propertyId: properties[0]?.id ?? "", date: "", time: "", name: "", email: "", phone: "", notes: "" });
  };

  return (
    <section className="section page-top schedule-page">
      <div className="section-heading">
        <p className="eyebrow">{t("scheduleEyebrow")}</p>
        <h1>{t("scheduleTitle")}</h1>
        <p>{t("scheduleText")}</p>
      </div>

      <div className="schedule-layout">
        <form className="visit-form" onSubmit={submit}>
          {sent && (
            <div className="success-box">
              <strong>{t("visitSuccessTitle")}</strong>
              <p>{t("visitSuccessText")}</p>
            </div>
          )}
          <label>
            <span>{t("chooseProperty")}</span>
            <select value={form.propertyId} onChange={(event) => update("propertyId", event.target.value)}>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.title}
                </option>
              ))}
            </select>
          </label>
          <div className="two-col">
            <label>
              <span>{t("preferredDate")}</span>
              <input required type="date" value={form.date} onChange={(event) => update("date", event.target.value)} />
            </label>
            <label>
              <span>{t("preferredTime")}</span>
              <input required type="time" value={form.time} onChange={(event) => update("time", event.target.value)} />
            </label>
          </div>
          <input required value={form.name} onChange={(event) => update("name", event.target.value)} placeholder={t("fullName")} />
          <input required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder={t("emailAddress")} />
          <input required value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder={t("phoneNumber")} />
          <textarea value={form.notes} onChange={(event) => update("notes", event.target.value)} placeholder={t("notes")} />
          <button className="solid-button" type="submit">
            <CalendarCheck size={17} /> {t("requestVisit")}
          </button>
        </form>

        <aside className="visit-panel">
          <p className="eyebrow">{t("tourDetails")}</p>
          <h2>{t("privateTours")}</h2>
          <p>{t("privateToursText")}</p>
          <div className="visit-steps">
            <span>01</span>
            <span>02</span>
            <span>03</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
