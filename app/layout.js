import "./globals.css";

export const metadata = {
  title: "Mounjet Sembalun | Explore, Experience, Remember",
  description: "Temukan penginapan, trip wisata, petik stroberi, dan layanan foto-video di Sembalun, Lombok melalui Mounjet Sembalun.",
  applicationName: "Mounjet Sembalun",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
