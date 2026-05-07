// components/Navbar.jsx
export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-8 py-4 border-b">
      <h1 className="text-xl font-bold">
        Edu<span className="text-orange-500">React</span>
      </h1>

      <div className="flex gap-6 text-sm">
        <a href="/">Home</a>
        <a href="/courses">Courses</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>

      <button className="bg-black text-white px-4 py-2 rounded">
        Get Started
      </button>
    </div>
  );
}