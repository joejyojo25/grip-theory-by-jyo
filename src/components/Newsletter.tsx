import { useState, type FormEvent } from "react";
import { useLanguage } from "../context/useLanguage";
import { content } from "../content";

const ENDPOINT = (import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined) ?? "";
const FALLBACK_MAILTO = (import.meta.env.VITE_NEWSLETTER_EMAIL as string | undefined) ?? "";

export default function Newsletter() {
  const { language } = useLanguage();
  const copy = content[language].newsletter;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    if (!ENDPOINT) {
      if (FALLBACK_MAILTO) {
        window.location.href = `${FALLBACK_MAILTO}?subject=Newsletter&body=${encodeURIComponent(email)}`;
        setStatus("success");
      } else {
        setStatus("error");
      }
      return;
    }
    setSubmitting(true);
    setStatus("idle");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, context: { language } }),
      });
      if (res.ok && !res.redirected) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="newsletter section" id="newsletter">
      <div className="newsletter-inner">
        <div className="newsletter-copy">
          <p className="eyebrow">{copy.kicker}</p>
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
        </div>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="sr-only">
            {copy.placeholder}
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.placeholder}
          />
          <button type="submit" disabled={submitting}>
            {submitting ? "..." : copy.button}
          </button>
          {status === "success" && <p className="newsletter-status ok">{copy.success}</p>}
          {status === "error" && <p className="newsletter-status err">{copy.error}</p>}
        </form>
      </div>
    </section>
  );
}
