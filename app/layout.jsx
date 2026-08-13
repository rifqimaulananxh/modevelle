import "./globals.css";
import { storeConfig } from "./data/store";
import { CartProvider } from "./components/CartProvider";

export const metadata = {
  title: storeConfig.brand,
  description: storeConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang={storeConfig.language}>
      <body className="__variable_d5f6a9"><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
