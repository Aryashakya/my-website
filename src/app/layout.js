import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

const description =
  "Arya Shakya, software engineer at MLExperts.ai. AI systems with LLMs and agentic workflows, and research on reading Nepal Script from stone inscriptions.";

export const viewport = {
  themeColor: "#030e1a",
};

export const metadata = {
  title: "Arya Shakya",
  description,
  openGraph: {
    title: "Arya Shakya",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Shakya",
    description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/hedvig-letters-serif-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/noto-sans-newa.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ibm-plex-sans-400-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <SmoothScroll />
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.hallmarkSlots = (m) => { for (const [k, v] of Object.entries(m)) { const s = document.querySelector(`[data-slot=\"${k}\"]`); if (!s) continue; const im = new Image(); im.src = typeof v === 'string' ? v : v.src; im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || ''; s.querySelectorAll(':scope > img').forEach((o) => o.remove()); s.prepend(im); } };\ndocument.querySelectorAll('[data-slot] img').forEach((i) => { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', () => i.remove(), { once: true }); });",
          }}
        />
      </body>
    </html>
  );
}
