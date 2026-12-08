import "./globals.css";

export const metadata = {
  title: "The Weeknd Album Shelf",
  description: "Interactive Weeknd album shelf with preview audio."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
