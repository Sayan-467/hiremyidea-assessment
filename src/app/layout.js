import "./globals.css";

export const metadata = {
  title: "Olive | Holistic Food Scanner",
  description: "Join a supportive community of over 200,000 users, get expert-backed insights, and simplify food choices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
