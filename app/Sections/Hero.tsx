import Button from "../Components/ui/Button";

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-center py-20">
      <h1 className="text-5xl md:text-7xl font-bold">
        DevTusk Technologies
      </h1>

      <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed">
        Building AI Systems, SaaS Platforms, Business Automation,
        and Digital Solutions for Modern Businesses.
      </p>

      <div className="mt-10">
        <Button>
          Get Started
        </Button>
      </div>
    </section>
  );
}