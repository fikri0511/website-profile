export default function Projects() {
  return (
    <section id="projects">
      <h2 className="text-3xl font-semibold mb-6">Featured Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-6 bg-neutral-900 rounded-2xl">
          <h3 className="text-xl font-medium mb-2">detikcom Android App</h3>
          <p className="text-neutral-400">
            Large-scale news application with Android Auto support, media playback,
            and optimized performance for millions of active users.
          </p>
          <p className="mt-3 text-sm text-neutral-500">
            Kotlin • MVVM • Media3 • Android Auto
          </p>
        </div>
      </div>
    </section>
  );
}
