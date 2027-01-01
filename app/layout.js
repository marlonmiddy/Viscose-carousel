import "./globals.css";

export const metadata = {
  title: {
    default:
      "Aurexis Digital Studio — Websites, Interactive Experiences & Digital Products",
    template: "%s — Aurexis Digital Studio",
  },
  description:
    "Aurexis Digital Studio is an independent creative digital studio engineering distinctive digital experiences. We combine design, technology and creative direction to build custom websites, interactive experiences and digital products. Designed with intent. Engineered with precision.",
  applicationName: "Aurexis Digital Studio",
  openGraph: {
    title: "Aurexis Digital Studio",
    description:
      "An independent creative digital studio engineering distinctive digital experiences. Designed with intent. Engineered with precision.",
    siteName: "Aurexis Digital Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurexis Digital Studio",
    description:
      "An independent creative digital studio engineering distinctive digital experiences. Designed with intent. Engineered with precision.",
  },
};

export const viewport = {
  themeColor: "#0e0e0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
