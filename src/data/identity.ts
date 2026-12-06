/** Facts shared by both languages. The bar registration number lives in the language files. */

export const identity = {
  name: "Talha Anıl Ateş",
  heroLines: ["Talha", "Anıl Ateş"] as const,
  email: "talhaanilates@gmail.com",
  emailHref: "mailto:talhaanilates@gmail.com",
  phone: "+90 534 705 80 71",
  phoneHref: "tel:+905347058071",
  portrait: {
    src: "/images/portrait.jpg",
    width: 695,
    height: 1024,
  },
} as const;
