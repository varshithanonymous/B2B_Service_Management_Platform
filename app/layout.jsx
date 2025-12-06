export const metadata = {
  title: 'B2B Service Management Platform',
  description: 'A cutting-edge B2B platform designed to help companies submit services and manage them as projects efficiently. Boost productivity and collaboration today!',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{margin: 0, padding: 0, background: '#0a0a0f', color: '#f1f5f9', fontFamily: 'system-ui, sans-serif'}}>
        {children}
      </body>
    </html>
  );
}