import localFont from "next/font/local";

/*
 * Self-hosted with next/font/local instead of next/font/google: the Google loader has to
 * download the font CSS during `next build`, and on Hostinger's build servers that request
 * failed ("Cannot read properties of null (reading '1')" in @next/font's google loader),
 * stopping the whole deploy. The files below are the official Google Fonts variable woff2
 * files for the same latin subset and weight ranges as before (Inter 400–800, Manrope
 * 600–800), so the page renders the same. Both fonts are SIL Open Font License 1.1.
 */
export const inter = localFont({
  src: "../../../fonts/inter-latin-wght.woff2",
  weight: "400 800",
  style: "normal",
  display: "swap",
  variable: "--font-zoho-inter",
});

export const manrope = localFont({
  src: "../../../fonts/manrope-latin-wght.woff2",
  weight: "600 800",
  style: "normal",
  display: "swap",
  variable: "--font-zoho-manrope",
});
