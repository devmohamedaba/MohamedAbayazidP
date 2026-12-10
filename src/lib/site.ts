import site from "../../site.config.json";

export const SITE = site;

export const waLink = (text = "Hi Mohamed, I saw your portfolio and I'd like to talk.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const HAS_CV = __HAS_CV__;
export const CV_URL = "/Mohamed-Abayazid-CV.pdf";
