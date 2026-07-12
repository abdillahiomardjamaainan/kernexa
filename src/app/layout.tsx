import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kernexa AI — L'AI Operations Hub",
  description: "Connectez vos données, déployez des agents intelligents et automatisez vos opérations avec Kernexa AI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
