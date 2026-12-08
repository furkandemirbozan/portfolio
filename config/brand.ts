// Brand identity — single source for Wordmark, <title> template, OG, favicon (05 §11.4).
// When the super-app gets a name, fill `productName` (and `logo`); nothing else changes.
export const brand = {
  personName: "Furkan Demirbozan",
  monogram: "FD",
  role: "Full Stack Developer",
  productName: null as string | null,
  logo: null as string | null,
  avatar: "/images/profile.jpg",
} as const;

/** Name shown in <title> suffix and wordmark: product name if set, else the person. */
export const brandTitle = brand.productName ?? brand.personName;
