import type { AppProps } from "next/app";
import "../src/styles/global.css";
import localFont from 'next/font/local'
import Header from "@/components/header";

const syne = localFont({
  src: '../src/assets/fonts/Syne/Syne-VariableFont_wght.ttf'
})

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <main className={`min-h-screen bg-stone-950 text-white ${syne.className} flex flex-col items-center`}>
      <Header/>
      <Component {...pageProps} />
    </main>
  );
}

export default MyApp;
