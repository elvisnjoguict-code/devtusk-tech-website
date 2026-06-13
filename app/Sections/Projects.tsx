export default function Projects() {
  const projects = [
    "AI Chat Platform",
    "E-Commerce System",
    "Business Automation Tool",
    "CRM Dashboard",
    "Analytics Platform",
    "Mobile App System"
  ];

  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-12">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((p) => (
          <div
            key={p}
            className="bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-blue-500 transition"
          >
            <h3 className="text-lg font-semibold">{p}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}