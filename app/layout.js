import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
// import BootstrapClient from '../components/BootstrapClient';
// import ClientScripts from '../components/ClientScripts'
// import '/css/bootstrap.min.css';

import 'bootstrap-icons/font/bootstrap-icons.css';
// import Script from 'next/script';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pacific - Travel Agency",
  description: "Travel with us!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
       
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-...hash..." crossOrigin="anonymous" referrerPolicy="no-referrer"/>

        <link href="https://fonts.googleapis.com/css?family=Poppins:300,400,500,600,700,800,900" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Arizonia&display=swap" rel="stylesheet" />

       
        <link rel="stylesheet" href="/css/animate.css" />
        <link rel="stylesheet" href="/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/css/owl.theme.default.min.css" />
        <link rel="stylesheet" href="/css/magnific-popup.css" />
        <link rel="stylesheet" href="/css/bootstrap-datepicker.css" />
        <link rel="stylesheet" href="/css/jquery.timepicker.css" />
        <link rel="stylesheet" href="/css/flaticon.css" />
        <link rel="stylesheet" href="/css/style.css" />

        
        <link
          rel="stylesheet"
          href="/css/font-awesome.min.css"
        /> 
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <BootstrapClient /> */}
        {/* <ClientScripts /> */}

        {children}

        {/* <Script src="/js/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/js/popper.min.js" strategy="beforeInteractive" />
        <Script src="/js/bootstrap.min.js" strategy="beforeInteractive" />
        <Script src="/js/jquery.easing.1.3.js" strategy="lazyOnload" />
        <Script src="/js/jquery.waypoints.min.js" strategy="lazyOnload" />
        <Script src="/js/jquery.stellar.min.js" strategy="lazyOnload" />
        <Script src="/js/owl.carousel.min.js" strategy="lazyOnload" />
        <Script src="/js/jquery.magnific-popup.min.js" strategy="lazyOnload" />
        <Script src="/js/jquery.animateNumber.min.js" strategy="lazyOnload" />
        <Script src="/js/bootstrap-datepicker.js" strategy="lazyOnload" />
        <Script src="/js/scrollax.min.js" strategy="lazyOnload" />
        <Script src="/js/google-map.js" strategy="lazyOnload" />
        <Script src="/js/main.js" strategy="lazyOnload" />

       
        <Script 
          src={`https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&sensor=false`} 
           strategy="lazyOnload" 
         /> 
      
        <Script src="https://use.fontawesome.com/releases/v5.15.4/js/all.js"
           strategy="beforeInteractive"/>  */}

{/* <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" strategy="beforeInteractive" /> */}

      </body>
    </html>
  );
}
