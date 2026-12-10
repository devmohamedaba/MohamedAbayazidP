import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Seo from "../components/Seo";
import { SITE } from "../lib/site";

const sections: { h: string; p: string[] }[] = [
  {
    h: "Overview",
    p: [
      "This is a personal portfolio site. It doesn't sell, rent or share your personal information with third parties for marketing purposes. This page explains what information is collected when you use the site and why.",
    ],
  },
  {
    h: "Information collected through the contact form",
    p: [
      `The contact form asks for your name, email address and project message. Submitting it opens your own email app with that information pre-filled, so the message is sent directly from your device to ${SITE.email}. This site does not store form submissions on a server or database.`,
      "That information is used only to respond to your inquiry and is not added to any mailing list or shared with third parties.",
    ],
  },
  {
    h: "Third-party links and content",
    p: [
      "This site links to third-party services: GitHub, LinkedIn, WhatsApp and a WordPress-hosted blog. Once you click through, that service's own privacy policy applies. The blog page fetches published post data from WordPress.com's public API to display article previews.",
      "Fonts are loaded from Google Fonts.",
    ],
  },
  {
    h: "Cookies and analytics",
    p: [
      "This site uses your browser's local storage only to remember your dark/light theme preference. Nothing is transmitted to a server. If analytics tools are added in the future, this section will be updated before they go live.",
    ],
  },
  {
    h: "Your rights",
    p: [
      "Since no personal data is stored on this site's servers, there is nothing to delete beyond the messages in your own email app. If you have any concern about information you've shared, reach out and it will be addressed promptly.",
    ],
  },
  { h: "Contact", p: [`Questions about this policy can be sent to ${SITE.email}.`] },
];

export default function PrivacyPolicy() {
  return (
    <div className="container-x max-w-3xl pb-20 pt-28 sm:pt-36">
      <Seo title="Privacy Policy | Mohamed Abayazid" description="What information is collected through this portfolio site and how it is used." path="/privacy-policy" />
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-accent no-underline hover:underline">
        <FaArrowLeft /> Back to home
      </Link>
      <h1 className="h2">Privacy policy</h1>
      <p className="mt-2 text-sm text-mute">Last updated: December 2026</p>
      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="mb-2 text-lg font-bold">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t} className="mb-3 leading-relaxed text-soft">
                {t}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
