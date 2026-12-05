import { useState } from "react";
import { profile, socials } from "../../data/site";
import Icon from "../Icon";

const OWNER_EMAIL = "ayanm4087@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

const SERVICE_CHIPS = [
  { name: "website", value: "Website Development", icon: "globe" },
  { name: "video", value: "Video Editing", icon: "video" },
  { name: "software", value: "Software Development", icon: "code" },
  { name: "teaching", value: "Teaching", icon: "grad" },
];

export default function ContactWindow() {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    navigator.clipboard?.writeText(OWNER_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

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
          text: `Sent — thanks${name ? `, ${name}` : ""}. I'll be in touch soon.`,
        });
        form.reset();
        return;
      }

      const message = result?.message ?? "";
      if (/activ/i.test(message)) {
        setStatus({
          type: "info",
          text: `One-time setup: an activation link was emailed to ${OWNER_EMAIL} — click it once and later messages come straight through.`,
        });
        return;
      }

      throw new Error(message || "The form endpoint rejected it");
    } catch {
      setStatus({
        type: "fallback",
        text: "Couldn't send automatically. Please write directly to ",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="win-split win-split--mail">
      <aside className="win-sidebar mail-sidebar">
        <div className="mail-sidebar__block">
          <p className="win-sidebar__heading">Direct Contact</p>
          <div className="mail-sidebar__email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="mac-btn mac-btn--ghost" onClick={copyEmail}>
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <a href={profile.phoneHref} className="mail-sidebar__link">
            +91 {profile.phone}
          </a>
        </div>

        <div className="mail-sidebar__block">
          <p className="win-sidebar__heading">Socials</p>
          <div className="mail-sidebar__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" title={s.label}>
                <Icon name={s.icon} />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="mail-sidebar__block">
          <p className="win-sidebar__heading">Availability</p>
          <p className="mail-sidebar__note">
            Open to software engineering roles and freelance projects.
          </p>
        </div>
      </aside>

      <div className="win-scroll mail-compose">
        <form className="mail-form" onSubmit={handleSubmit}>
          <div className="mail-form__header">
            <div className="mail-form__line">
              <span>To:</span>
              <strong>Ayan Mahboob &lt;{OWNER_EMAIL}&gt;</strong>
            </div>
            <div className="mail-form__line">
              <label htmlFor="mac-name">From:</label>
              <input id="mac-name" type="text" name="name" placeholder="Your name" required />
            </div>
            <div className="mail-form__line">
              <label htmlFor="mac-email">Reply-To:</label>
              <input
                id="mac-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <fieldset className="mail-chips">
            <legend>What do you need?</legend>
            <div className="mail-chips__row">
              {SERVICE_CHIPS.map((chip) => (
                <label className="mail-chip" key={chip.name}>
                  <input type="checkbox" name={chip.name} value={chip.value} />
                  <span>
                    <Icon name={chip.icon} />
                    {chip.value}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="mail-textarea-wrap">
            <span>Message</span>
            <textarea
              name="message"
              rows={5}
              placeholder="Tell me about your project, timeline or role…"
              required
            />
          </label>

          <div className="mail-form__footer">
            <button type="submit" className="mac-btn mac-btn--primary" disabled={sending}>
              {sending ? "Sending…" : "Send Message"}
              <Icon name="arrow-right" />
            </button>

            {status && (
              <p className={`mail-status is-${status.type}`} role="status">
                {status.text}
                {status.type === "fallback" && <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
