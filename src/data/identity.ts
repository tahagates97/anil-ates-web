/** Facts shared by both languages. Do not invent a bar registration number; the CV does not include one. */

export const identity = {
  name: "Talha Anıl Ateş",
  heroLines: ["Talha", "Anıl Ateş"] as const,
  email: "talhaanilates@gmail.com",
  emailHref: "mailto:talhaanilates@gmail.com",
  phone: "+90 534 705 80 71",
  phoneHref: "tel:+905347058071",
  portrait: {
    src: "/images/portrait.jpg",
    width: 292,
    height: 292,
  },
} as const;
