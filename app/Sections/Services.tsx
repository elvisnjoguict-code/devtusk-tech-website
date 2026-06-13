import ServiceCard from "../Components/ui/ServiceCard";

export default function Services() {
  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <ServiceCard
          title="Web Development"
          description="Modern, scalable websites and SaaS platforms."
        />

        <ServiceCard
          title="AI Systems"
          description="Automation, AI agents, and intelligent workflows."
        />

        <ServiceCard
          title="Business Software"
          description="Custom systems built for companies and startups."
        />

        <ServiceCard
          title="Mobile Apps"
          description="Cross-platform mobile applications."
        />

        <ServiceCard
          title="Cloud Systems"
          description="Scalable backend and cloud infrastructure."
        />

        <ServiceCard
          title="Automation Tools"
          description="Tools that replace manual business processes."
        />
      </div>
    </section>
  );
}