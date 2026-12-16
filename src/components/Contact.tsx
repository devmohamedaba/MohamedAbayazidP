import { useState, type FormEvent } from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { SITE, waLink } from "../lib/site";
import { Reveal } from "../lib/motion";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Project inquiry from ${f.get("name")}`;
    const body = `${f.get("message")}\n\nFrom: ${f.get("name")} <${f.get("email")}>`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "w-full rounded-xl border border-line bg-page px-4 py-3 text-sm text-ink outline-none transition placeholder:text-mute focus:border-accent focus:ring-2 focus:ring-accent/30";

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <div className="card relative overflow-hidden p-8 sm:p-14">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
              style={{ background: "rgb(var(--accent))" }}
              aria-hidden="true"
            />
            <div className="relative grid gap-12 lg:grid-cols-2">
              <div>
                <p className="eyebrow">Get in Touch</p>
                <h2 className="h2">
                  Tell me about your <span className="mark-hl">next project</span>.
                </h2>
                <p className="lead">Message me and I'll reply with the first things I'd look at on your site.</p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={waLink("Hi Mohamed, I'd like to talk about my website.")} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <FaWhatsapp /> WhatsApp me
                  </a>
                  <a href={`mailto:${SITE.email}`} className="btn-ghost">
                    <FaEnvelope /> Email
                  </a>
                </div>

                <ul className="mt-8 flex list-none gap-3 p-0">
                  <li>
                    <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-soft transition hover:border-accent hover:text-accent">
                      <FaGithub />
                    </a>
                  </li>
                  <li>
                    <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-soft transition hover:border-accent hover:text-accent">
                      <FaLinkedin />
                    </a>
                  </li>
                </ul>
              </div>

              <form onSubmit={onSubmit} className="space-y-4" aria-label="Project inquiry form">
                <div>
                  <label htmlFor="c-name" className="sr-only">
                    Your name
                  </label>
                  <input id="c-name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
                </div>
                <div>
                  <label htmlFor="c-email" className="sr-only">
                    Your email
                  </label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="Your email" className={field} />
                </div>
                <div>
                  <label htmlFor="c-msg" className="sr-only">
                    Describe your project
                  </label>
                  <textarea id="c-msg" name="message" required rows={5} placeholder="Describe your project…" className={`${field} resize-none`} />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send message
                </button>
                <p className="text-xs text-mute" role="status">
                  {sent ? "Your email app should open with the message ready to send." : "This opens your email app with the message pre-filled."}
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
