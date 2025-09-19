export default function About() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-3xl font-bold text-purple-400">About Us</h2>
        <p className="mt-4 text-gray-300">
          We are storytellers with cameras, passionate about capturing raw beauty. From portraits to landscapes, 
          our mission is to freeze the emotions behind every frame we click.
        </p>
      </div>
      <img src="/about.jpg" alt="About Photography" className="rounded-2xl shadow-lg" />
    </section>
  );
}
