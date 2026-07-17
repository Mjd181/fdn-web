export const contactNavLinks = [
  { href: "/contact", key: "contact" },
  { href: "/offices", key: "offices" },
  { href: "/request-proposal", key: "requestProposal" },
  { href: "/request-consultation", key: "requestConsultation" },
  { href: "/partners", key: "partners" },
  { href: "/investors", key: "investors" },
  { href: "/faq", key: "faq" },
] as const;

export const contactPaths = contactNavLinks.map((l) => l.href);
