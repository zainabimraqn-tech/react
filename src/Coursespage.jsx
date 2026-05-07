// pages/Courses.jsx
import { useState } from "react";
import CourseCard from "../components/CourseCard";

export default function Courses() {
  const [filter, setFilter] = useState("All");

  const courses = [
    { title: "HTML", tag: "Frontend", price: "2500" },
    { title: "JavaScript", tag: "JS", price: "3500" },
    { title: "React", tag: "React", price: "5000" }
  ];

  const filteredCourses =
    filter === "All"
      ? courses
      : courses.filter(c => c.tag === filter);

  return (
    <div className="p-8">
      <div className="flex gap-4 mb-4">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("JS")}>JS</button>
        <button onClick={() => setFilter("React")}>React</button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filteredCourses.map((course, i) => (
          <CourseCard key={i} {...course} />
        ))}
      </div>
    </div>
  );
}