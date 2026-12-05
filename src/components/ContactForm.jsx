import { useState } from "react";
import Reveal from "./Reveal";
import Icon from "./Icon";

const OWNER_EMAIL = "ayanm4087@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

const SERVICE_CHIPS = [
  { name: "website", value: "Website Development", icon: "globe" },
  { name: "video", value: "Video Editing", icon: "video" },
  { name: "software", value: "Software Development", icon: "code" },
  { name: "teaching", value: "Teaching", icon: "grad" },
];

export default function ContactForm() {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();

    const services = SERVICE_CHIPS.map((chip) => data.get(chip.name))
      .filter(Boolean)
      .map(String);

    const payload = {
      name,
      email: String(data.get("email") ?? "").trim(),
      services: services.length ? services.join(", ") : "Not specified",
      message: String(data.get("message") ?? "").trim(),
      _subject: `Portfolio enquiry from ${name || "the website"}`,
      _template: "table",
      _captcha: "false",
    };

    setSending(true);
    setStatus({ type: "pending", text: "Sending…" });

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (result && String(result.success) === "true") {
        setStatus({
          type: "success",
          text: `Sent — thanks, ${name ? `${name}.` : "I'll be in touch soon."}`,
        });
        form.reset();
        return;
      }

      const message = result?.message ?? "";

      /* The first submission from a new form address must be activated once
         from the owner's inbox before the endpoint starts delivering. */
      if (/activ/i.test(message)) {
        setStatus({
          type: "info",
          text: `One-time setup: an activation link was emailed to ${OWNER_EMAIL} — click it once and later messages come straight through.`,
        });
        return;
      }

      throw new Error(message || "The form endpoint rejected it");
    } catch (error) {
      console.error("Contact form: send failed:", error);
      setStatus({
        type: "fallback",
        text: "Couldn't send automatically. Your mail app should open with everything filled in; if it didn't, just write to ",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <Reveal as="form" className="form-card" onSubmit={handleSubmit}>
      <h3 className="form-card__title">Tell me about the project</h3>
      <p className="form-card__hint">
        Fill this in and press Send message — it goes straight to my inbox at {OWNER_EMAIL}.
      </p>

      <div className="form__row">
        <label className="field">
          <span>Name</span>
          <input type="text" name="name" id="name" placeholder="Your name" required />
        </label>

        <label className="field">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="you@example.com"
            required
          />
        </label>
      </div>

      <fieldset className="chips">
        <legend>What do you need?</legend>

        {SERVICE_CHIPS.map((chip) => (
          <label className="chip" key={chip.name}>
            <input type="checkbox" name={chip.name} value={chip.value} />
            <span>
              <Icon name={chip.icon} />
              {chip.value}
            </span>
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>Message</span>
        <textarea id="message" name="message" placeholder="Tell me about the project"></textarea>
      </label>

      <button type="submit" className="btn btn--primary form__submit" disabled={sending}>
        Send message
        <Icon name="arrow-right" />
      </button>

      <p className="form-status" role="status" aria-live="polite" hidden={!status}>
        {status?.text}
        {status?.type === "fallback" ? (
          <>
            <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
          </>
        ) : null}
      </p>
    </Reveal>
  );
}
