import "./globals.css";

export const metadata = {
  title: "Fikri – Senior Android Developer",
  description: "Senior Android Developer with experience in large-scale apps, Android Auto, and modern Android architecture.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100 antialiased">
        {children}
      </body>
    </html>
  );
}
