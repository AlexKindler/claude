import type { Metadata, Viewport } from "next";
import "./globals.css";
import SupportButton from "@/components/SupportButton";

export const metadata: Metadata = {
  title: "MindQuest — Learn skills for a calmer mind",
  description:
    "Short, daily lessons in CBT, DBT, ACT, and mindfulness. Educational — not a substitute for professional care.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3f8e68",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto flex min-h-screen max-w-screen-sm flex-col">
          <main className="flex-1 pb-24">{children}</main>
          <footer className="px-6 py-6 text-center text-[11px] leading-relaxed text-ink-500">
            <p>
              <strong>Not a medical service.</strong> MindQuest is an educational
              tool and not a substitute for diagnosis or treatment by a licensed
              professional. If you are in crisis, tap the Support button.
            </p>
          </footer>
        </div>
        <SupportButton />
      </body>
    </html>
  );
}
