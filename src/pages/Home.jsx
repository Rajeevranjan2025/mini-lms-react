import { useState, useEffect } from "react";
import CourseCard from "../components/CourseCard";
import { courses as defaultCourses } from "../data/courses";

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load courses
  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("courses")) || defaultCourses;
    setCourses(stored);
  }, []);

  // Save courses helper
  const saveCourses = (updated) => {
    setCourses(updated);
    localStorage.setItem("courses", JSON.stringify(updated));
  };

  // Add or Edit course
  const addOrEditCourse = () => {
    if (!title.trim() || !description.trim()) return;

    if (editingId) {
      const updated = courses.map((c) =>
        c.id === editingId
          ? { ...c, title, description }
          : c
      );
      saveCourses(updated);
      setEditingId(null);
    } else {
      const newCourse = {
        id: title.toLowerCase().replace(/\s+/g, "-"),
        title,
        description,
        lessons: [],
      };
      saveCourses([...courses, newCourse]);
    }

    setTitle("");
    setDescription("");
  };

  // Delete course
  const deleteCourse = (id) => {
    const updated = courses.filter((c) => c.id !== id);
    saveCourses(updated);

    // cleanup
    localStorage.removeItem(`lessons-${id}`);
    const progress = JSON.parse(localStorage.getItem("progress")) || {};
    delete progress[id];
    localStorage.setItem("progress", JSON.stringify(progress));
  };

  // Start editing
  const editCourse = (course) => {
    setEditingId(course.id);
    setTitle(course.title);
    setDescription(course.description);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Available Courses
      </h1>

      {/* ADD / EDIT COURSE */}
      <div className="bg-white p-4 rounded-xl shadow mb-8">
        <h2 className="text-lg font-semibold mb-3">
          {editingId ? "Edit Course" : "Add New Course"}
        </h2>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Course title"
            className="border p-3 rounded-lg flex-1"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Course description"
            className="border p-3 rounded-lg flex-1"
          />
          <button
            onClick={addOrEditCourse}
            className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700"
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>
      </div>

      {/* COURSE LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="relative">
            <CourseCard course={course} />

            {/* ACTIONS */}
            <div className="absolute top-3 right-3 flex gap-2">
              <button
                onClick={() => editCourse(course)}
                className="text-xs bg-yellow-400 px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => deleteCourse(course.id)}
                className="text-xs bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
