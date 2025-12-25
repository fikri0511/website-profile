export default function Contact() {
  return (
    <section className="pb-32">
      <h2 className="text-3xl font-semibold mb-6">Contact</h2>
      <p className="text-neutral-400 mb-4">
        Interested in working together or discussing opportunities?
      </p>

      <div className="flex gap-6">
        <a href="mailto:your@email.com" className="text-emerald-400">Email</a>
        <a href="https://github.com/yourgithub" className="text-emerald-400">GitHub</a>
        <a href="https://linkedin.com/in/yourlinkedin" className="text-emerald-400">LinkedIn</a>
      </div>
    </section>
  );
}
