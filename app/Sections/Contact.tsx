export default function Contact() {
  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-6">Contact DevTusk</h2>

      <p className="text-gray-400 mb-10">
        Let’s build something powerful together.
      </p>

      <div className="max-w-md mx-auto flex flex-col gap-4">
        <input
          className="p-3 bg-gray-900 border border-gray-800 rounded"
          placeholder="Name"
        />

        <input
          className="p-3 bg-gray-900 border border-gray-800 rounded"
          placeholder="Email"
        />

        <textarea
          className="p-3 bg-gray-900 border border-gray-800 rounded"
          placeholder="Message"
        />

        <button className="bg-blue-600 hover:bg-blue-700 p-3 rounded">
          Send Message
        </button>
      </div>
    </section>
  );
}