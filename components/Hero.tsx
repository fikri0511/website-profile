export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center">
      <h1 className="text-4xl md:text-6xl font-bold">
        Fikri
        <span className="block text-emerald-400 mt-2">
          Senior Android Developer
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-neutral-400 text-lg">
        Android Engineer with strong experience building high-traffic mobile applications,
        Android Auto integration, and scalable architectures using modern Android best practices.
      </p>

      <div className="mt-8 flex gap-4">
        <a href="#projects" className="px-6 py-3 bg-emerald-500 text-black rounded-xl font-medium">
          View Portfolio
        </a>
        <a href="/cv.pdf" className="px-6 py-3 border border-neutral-700 rounded-xl">
          Download CV
        </a>
      </div>
    </section>
  );
}
