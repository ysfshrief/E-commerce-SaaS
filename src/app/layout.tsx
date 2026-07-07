import "./globals.css";

/** Pass-through root layout — the [locale] layout owns <html>. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
