import { FormEvent, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { site } from "../content/site";

export default function MailForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(site.contact.topics[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[CorrLink] ${topic}${name ? ` — ${name}` : ""}`);
    const body = encodeURIComponent(
      `${message}\n\n${name ? `Name: ${name}\n` : ""}${email ? `Reply to: ${email}` : ""}`.trim(),
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="mail-form" onSubmit={handleSubmit}>
      <h2 className="mail-form__title">Send a message</h2>

      <div className="mail-form__row">
        <label className="field">
          <span>Your name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            autoComplete="name"
          />
        </label>

        <label className="field">
          <span>Your email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>
      </div>

      <label className="field">
        <span>Topic</span>
        <span className="select-wrap">
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            {site.contact.topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <ChevronDown className="select-icon" size={17} aria-hidden="true" />
        </span>
      </label>

      <label className="field">
        <span>Your message</span>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what happened or what you need"
          required
        />
      </label>

      <div className="mail-form__foot">
        <button type="submit" className="pill-btn pill-btn--primary mail-form__submit">
          <span className="pill-btn__label">Open in Mail</span>
          <span className="pill-btn__circle" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={2.2} />
          </span>
        </button>
      </div>
    </form>
  );
}
