export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center py-5 border-b border-gray-800 bg-black/80 backdrop-blur">
      <div className="text-2xl font-bold text-blue-500">
        DevTusk
      </div>

      <div className="hidden md:flex gap-8 text-gray-300">
        <a className="hover:text-white transition" href="#">Home</a>
        <a className="hover:text-white transition" href="#">Services</a>
        <a className="hover:text-white transition" href="#">Projects</a>
        <a className="hover:text-white transition" href="#">Contact</a>
      </div>
    </nav>
  );
}