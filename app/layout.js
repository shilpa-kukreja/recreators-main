import "./globals.css";
import "@css/flaticon.min.css";
import "@css/fontawesome-5.14.0.min.css";
import "@css/bootstrap.min.css";
import "@css/magnific-popup.min.css";
import "@css/nice-select.min.css";
import "@css/aos.css";
import "@css/slick.min.css";
import "@css/style.css";
import ToastProvider from "@/components/ToastProvider";
import { AppContextProvider } from "@/app/context/AppContext";
import { ToastContainer } from "react-toastify";
import Providers from "./providers";



export const metadata = {
  title: "Recreators - Packaging Design & Branding Agency",
  description: "Recreators is a leading packaging design and branding agency that specializes in creating innovative and impactful designs for businesses across various industries. Our team of experts combines creativity, strategy, and market insights to deliver packaging solutions that enhance brand identity and drive consumer engagement.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppContextProvider>
          <Providers>
        {children}
        </Providers>
        <ToastProvider /> 
        </AppContextProvider>
        <ToastContainer />

       <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
      </body>
    </html>
  );
}
