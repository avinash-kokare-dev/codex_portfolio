import "./global.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/caveat/700.css";
import { profile as p } from "./profile";
export const metadata = {
  title: p.name + " • " + p.role,
  description: p.intro + " " + p.description,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
