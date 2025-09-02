import NavBar from '../../components/NavBar';

export default function About() {
  return (
    <section className="text-center">
      <NavBar />
      <h2 className="text-3xl font-bold mb-4 text-pink-300">About Me</h2>
      <p className="mb-6">I'm a senior front-end engineer with a love for vibrant design and smooth user experiences. I specialize in React, Next.js, Tailwind CSS, and TypeScript.</p>
      <ul className="list-disc list-inside text-left mx-auto max-w-md">
        <li>🌈 Creative UI/UX</li>
        <li>⚡ Fast & Responsive</li>
        <li>🔒 Clean Code</li>
        <li>🚀 Modern Technologies</li>
      </ul>
    </section>
  );
}
