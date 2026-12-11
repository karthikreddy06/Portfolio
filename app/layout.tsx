import type { Metadata } from "next";
import { name, siteUrl } from "./data/profile";
import "./globals.css";

const title = name + " | Engineering Portfolio";
const description = "Engineering portfolio of Mukkamalla Karthik Reddy, an AI & Data Science graduate building generative AI applications, backend systems, and analytics software.";
const socialImage = { url: "/social-preview.jpg", width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | " + name },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", url: "/", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const preferredTheme = `try {
  var saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') document.documentElement.dataset.theme = saved;
  else if (matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark';
} catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferredTheme }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <div className="texture" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
