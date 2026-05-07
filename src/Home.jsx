// pages/Home.jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import CourseCard from "./components/CourseCard";
import Footer from "./components/Footer";

export default function Home() {
   
  const [hover, setHover] = useState(false);

  const courses = [
    { title: "HTML & CSS Basics", tag: "Frontend", price: "Rs.2500" },
    { title: "JavaScript DOM", tag: "JS", price: "Rs.3500" },
    { title: "React + Tailwind", tag: "React", price: "Rs.5000" }
  ];

  return (
    <>
   

      <Navbar />

      {/* Hero */}
      <div className="bg-black text-white p-10">
        <h1 className="text-3xl font-bold">
          Learn to Build <span className="text-orange-500">Real Apps</span>
        </h1>

        <button
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="mt-4 px-5 py-2 rounded bg-orange-500"
        >
          {hover ? "Start Now 🚀" : "Explore Courses"}
        </button>
      </div>

      {/* Courses */}
      <div className="grid grid-cols-3 gap-4 p-8">
        {courses.map((course, index) => (
          <CourseCard key={index} {...course} />
        ))}
      </div>
      <Footer/>
    </>
  );
}