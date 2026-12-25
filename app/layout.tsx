import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "./globals.css";
export const metadata = {
  title: "VESTIS — Fitting studio",
  description:
    "Explore a collection, save styles and manage your fashion storefront.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
