import "../globals.css";
import "../navigation.css";
import "../information.css";
import "../company-map.css";
import "../single-dose-menu.css";
import "../technology.css";
import "../site-responsive.css";
import "../home-responsive.css";
import "../localized.css";


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
