export default function Home() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-4xl font-bold text-pink-400">Capturing Moments, Telling Stories</h2>
        <p className="mt-4 text-lg text-gray-300">
          Photography is more than just images—it’s emotions frozen in time. At LensCraft, we transform fleeting 
          moments into timeless stories through the art of light and lens.
        </p>
      </div>
      <img src="/home.jpg" alt="Photography" className="rounded-2xl shadow-lg" />
    </section>
  );
}
