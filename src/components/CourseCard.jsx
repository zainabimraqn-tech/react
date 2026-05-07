export default function CourseCard({ title, tag, price }) {
  return (
    <div className="border rounded-xl p-4">
      <h4 className="text-xs text-gray-500 uppercase">{tag}</h4>
      <h2 className="font-bold">{title}</h2>

      <div className="flex justify-between mt-3">
        <span className="font-bold">{price}</span>
        <button className="bg-black text-white px-3 py-1 rounded">
          Enroll
        </button>
      </div>
    </div>
  );
}