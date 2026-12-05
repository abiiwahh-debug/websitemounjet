import "./globals.css";

export const metadata = {
  title: "Mounjet Sembalun | Jelajahi Sembalun",
  description: "Temukan penginapan, trip wisata, petik stroberi, dan layanan foto-video di Sembalun, Lombok.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
