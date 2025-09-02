import './globals.css';
import type { AppProps } from 'next/app';
import NavBar from '../components/NavBar';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className="bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 min-h-screen text-white">
      <NavBar />
      <main className="max-w-2xl mx-auto p-6 rounded-xl bg-white/20 shadow-lg">
        <Component {...pageProps} />
      </main>
    </div>
  );
}
