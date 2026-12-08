// Local TR/EN strings for the share UI (T23). messages/*.json is owned by T21, so the
// share components carry their own small map keyed by locale.
import type { AppLocale } from "@/i18n/routing";

const strings = {
  tr: {
    share: "Paylaş",
    dialogTitle: "Bu sayfayı paylaş",
    dialogDesc: "QR kodu telefonun kamerasıyla okut ya da linki kopyala.",
    qrCaption: "QR kod portfolyonun ana sayfasını açar.",
    cardTitle: "QR ile aç",
    cardBody: "Telefonun kamerasıyla okut; portfolyo doğrudan açılsın.",
    qrAlt: "Portfolyo ana sayfasının QR kodu",
    copyLink: "Linki kopyala",
    copied: "Kopyalandı",
    nativeShare: "Uygulamayla paylaş",
    downloadPng: "PNG indir",
    downloadSvg: "SVG indir",
    close: "Kapat",
    linkLabel: "Sayfa linki",
  },
  en: {
    share: "Share",
    dialogTitle: "Share this page",
    dialogDesc: "Scan the QR code with your phone camera or copy the link.",
    qrCaption: "The QR code opens the portfolio home page.",
    cardTitle: "Open with QR",
    cardBody: "Scan it with your phone camera to open the portfolio.",
    qrAlt: "QR code for the portfolio home page",
    copyLink: "Copy link",
    copied: "Copied",
    nativeShare: "Share via app",
    downloadPng: "Download PNG",
    downloadSvg: "Download SVG",
    close: "Close",
    linkLabel: "Page link",
  },
} as const satisfies Record<AppLocale, Record<string, string>>;

export type ShareStrings = (typeof strings)[AppLocale];

export function shareStrings(locale: string): ShareStrings {
  return locale === "en" ? strings.en : strings.tr;
}
