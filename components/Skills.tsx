const skills = {
  Android: ["Kotlin", "Jetpack Compose", "Android Auto", "Media3", "ExoPlayer"],
  Architecture: ["MVVM", "Clean Architecture", "Modularization"],
  Tools: ["Git", "Firebase", "Gradle", "CI/CD"],
  Quality: ["Unit Testing", "Performance Optimization", "Crash Monitoring"],
};

export default function Skills() {
  return (
    <section>
      <h2 className="text-3xl font-semibold mb-6">Skills</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {Object.entries(skills).map(([title, items]) => (
          <div key={title}>
            <h3 className="font-medium mb-3 text-emerald-400">{title}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map(skill => (
                <span key={skill} className="px-3 py-1 bg-neutral-800 rounded-lg text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
