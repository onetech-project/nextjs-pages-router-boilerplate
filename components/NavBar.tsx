import Link from 'next/link';

export default function NavBar() {
  return (
    <nav className="flex justify-center gap-8 py-6 text-lg font-bold">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/projects">Projects</Link>
    </nav>
  );
}
