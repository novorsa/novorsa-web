// Spoločné údaje pre všetky jazykové verzie (kontakty, firma). Preložiteľné texty sú v sk.ts, cz.ts a en.ts.

export const site = {
  name: "Novorsa",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://novorsa.sk",
  email: "info@novorsa.sk",
  phone: "+421 903 526 823",
  linkedin: "https://www.linkedin.com/company/novorsa/",
  facebook: "", // doplniť URL Facebook stránky – ikona sa zobrazí automaticky
  company: {
    name: "JP Business Solutions s. r. o.",
    ico: "55530435",
    vat: "SK2122025411",
    street: "Kukučínova 4257/4",
    city: "900 25 Chorvátsky Grob",
  },
};
