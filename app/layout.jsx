export const metadata = {
  title: "Website Maintenance Services | Yippie Maintenance",
  description: "Professional website maintenance solutions to secure, optimize, and sustain peak performance for your business in 2024."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, fontFamily: 'Inter' }}>{children}</body>
    </html>
  );
}