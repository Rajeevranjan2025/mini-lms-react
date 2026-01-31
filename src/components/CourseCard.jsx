import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  const progressData = JSON.parse(localStorage.getItem("progress")) || {};
  const completed = progressData[course.id] || [];
  const percent = Math.round(
    (completed.length / course.lessons.length) * 100
  );

  return (
    <Link to={`/course/${course.id}`}>
      <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition border">
        <h2 className="text-xl font-semibold text-gray-900">
          {course.title}
        </h2>

        <p className="text-gray-600 mt-2">
          {course.description}
        </p>

        <div className="mt-4">
          <div className="w-full bg-gray-200 h-2 rounded-full">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="text-sm text-gray-500 mt-1">
            {percent}% completed
          </p>
        </div>
      </div>
    </Link>
  );
}
