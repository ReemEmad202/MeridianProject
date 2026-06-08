import { FormEvent, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { agents } from "../data/seed";
import { emptyProperty, getInquiries, getProperties, getSession, saveProperties } from "../services/storage";
import type { Property } from "../types/models";

export default function Admin() {
  const session = getSession();
  const [properties, setProperties] = useState(getProperties());
  const [editing, setEditing] = useState<Property>(emptyProperty());
  const [message, setMessage] = useState("");
  const inquiries = useMemo(() => getInquiries(), []);

  if (session?.role !== "admin") return <Navigate to="/login" replace />;

  const update = (field: keyof Property, value: string | number | boolean) => {
    setEditing({ ...editing, [field]: value });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const normalized: Property = {
      ...editing,
      amenities: typeof editing.amenities === "string" ? String(editing.amenities).split(",").map((item) => item.trim()).filter(Boolean) : editing.amenities,
      images: editing.images.length ? editing.images : [getProperties()[0].images[0]],
    };
    const exists = properties.some((property) => property.id === normalized.id);
    const next = exists ? properties.map((property) => (property.id === normalized.id ? normalized : property)) : [normalized, ...properties];
    setProperties(next);
    saveProperties(next);
    setEditing(emptyProperty());
    setMessage("Property saved.");
  };

  const edit = (property: Property) => {
    setEditing(property);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = (id: string) => {
    const next = properties.filter((property) => property.id !== id);
    setProperties(next);
    saveProperties(next);
    setMessage("Property removed.");
  };

  return (
    <section className="section page-top admin-page">
      <div className="section-heading">
        <p className="eyebrow">Admin</p>
        <h1>Manage Meridian content</h1>
        <p>Add, edit, and remove local property listings. Submitted inquiries appear below.</p>
      </div>

      <div className="admin-layout">
        <form className="admin-form" onSubmit={submit}>
          <h2>{properties.some((property) => property.id === editing.id) ? "Edit property" : "Add property"}</h2>
          {message && <p className="success-inline">{message}</p>}
          <input required value={editing.title} onChange={(event) => update("title", event.target.value)} placeholder="Property title" />
          <input required value={editing.location} onChange={(event) => update("location", event.target.value)} placeholder="Location" />
          <input required value={editing.address} onChange={(event) => update("address", event.target.value)} placeholder="Address" />
          <div className="two-col">
            <input required type="number" value={editing.price} onChange={(event) => update("price", Number(event.target.value))} placeholder="Price" />
            <input required type="number" value={editing.area} onChange={(event) => update("area", Number(event.target.value))} placeholder="Area" />
          </div>
          <div className="two-col">
            <select value={editing.status} onChange={(event) => update("status", event.target.value)}>
              <option value="sale">For sale</option>
              <option value="rent">For rent</option>
            </select>
            <select value={editing.type} onChange={(event) => update("type", event.target.value)}>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Penthouse</option>
              <option>Townhouse</option>
              <option>Office</option>
            </select>
          </div>
          <div className="two-col">
            <input type="number" value={editing.bedrooms} onChange={(event) => update("bedrooms", Number(event.target.value))} placeholder="Bedrooms" />
            <input type="number" value={editing.bathrooms} onChange={(event) => update("bathrooms", Number(event.target.value))} placeholder="Bathrooms" />
          </div>
          <select value={editing.agentId} onChange={(event) => update("agentId", event.target.value)}>
            {agents.map((agent) => <option key={agent.id} value={agent.id}>{agent.name}</option>)}
          </select>
          <textarea required value={editing.description} onChange={(event) => update("description", event.target.value)} placeholder="Description" />
          <input
            value={editing.amenities.join(", ")}
            onChange={(event) => setEditing({ ...editing, amenities: event.target.value.split(",").map((item) => item.trim()) })}
            placeholder="Amenities separated by commas"
          />
          <label className="checkbox-line">
            <input type="checkbox" checked={editing.featured} onChange={(event) => update("featured", event.target.checked)} />
            Feature on home page
          </label>
          <button className="solid-button" type="submit">Save property</button>
        </form>

        <div className="admin-list">
          {properties.map((property) => (
            <article className="admin-row" key={property.id}>
              <img src={property.images[0]} alt={property.title} />
              <div>
                <strong>{property.title}</strong>
                <span>{property.location} · {property.status}</span>
              </div>
              <button className="ghost-button" onClick={() => edit(property)}>Edit</button>
              <button className="danger-button" onClick={() => remove(property.id)}>Delete</button>
            </article>
          ))}
        </div>
      </div>

      <section className="inquiries">
        <h2>Customer inquiries</h2>
        {inquiries.length ? inquiries.map((inquiry) => (
          <article className="inquiry-row" key={inquiry.id}>
            <strong>{inquiry.name}</strong>
            <span>{inquiry.email} · {inquiry.phone}</span>
            <p>{inquiry.message}</p>
          </article>
        )) : <p className="muted">No inquiries submitted yet.</p>}
      </section>
    </section>
  );
}
