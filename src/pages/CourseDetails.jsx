import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { courses as defaultCourses } from "../data/courses";

export default function CourseDetails() {
  const { id } = useParams();

  const storedCourses =
    JSON.parse(localStorage.getItem("courses")) || defaultCourses;

  const baseCourse = storedCourses.find((c) => c.id === id);

  const [lessons, setLessons] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [newLesson, setNewLesson] = useState("");
  const [editingLessonId, setEditingLessonId] = useState(null);

  useEffect(() => {
    if (!baseCourse) return;

    const storedLessons =
      JSON.parse(localStorage.getItem(`lessons-${id}`)) ||
      baseCourse.lessons ||
      [];

    setLessons(storedLessons);

    const progress = JSON.parse(localStorage.getItem("progress")) || {};
    setCompleted(progress[id] || []);
  }, [id, baseCourse]);

  const saveLessons = (updated) => {
    setLessons(updated);
    localStorage.setItem(`lessons-${id}`, JSON.stringify(updated));
  };

  const addOrEditLesson = () => {
    if (!newLesson.trim()) return;

    if (editingLessonId) {
      const updated = lessons.map((l) =>
        l.id === editingLessonId ? { ...l, title: newLesson } : l
      );
      saveLessons(updated);
      setEditingLessonId(null);
    } else {
      saveLessons([
        ...lessons,
        { id: Date.now(), title: newLesson },
      ]);
    }

    setNewLesson("");
  };

  const deleteLesson = (lessonId) => {
    const updated = lessons.filter((l) => l.id !== lessonId);
    saveLessons(updated);

    const progress = JSON.parse(localStorage.getItem("progress")) || {};
    progress[id] = (progress[id] || []).filter(
      (l) => l !== lessonId
    );
    localStorage.setItem("progress", JSON.stringify(progress));
    setCompleted(progress[id]);
  };

  const toggleLesson = (lessonId) => {
    const updated = completed.includes(lessonId)
      ? completed.filter((l) => l !== lessonId)
      : [...completed, lessonId];

    setCompleted(updated);

    const progress = JSON.parse(localStorage.getItem("progress")) || {};
    progress[id] = updated;
    localStorage.setItem("progress", JSON.stringify(progress));
  };

  const startEdit = (lesson) => {
    setEditingLessonId(lesson.id);
    setNewLesson(lesson.title);
  };

  if (!baseCourse) return <p className="p-6">Course not found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/" className="text-blue-600">
        ← Back
      </Link>

      <h1 className="text-3xl font-bold mt-4">
        {baseCourse.title}
      </h1>

      <p className="text-gray-600 mt-2">
        {baseCourse.description}
      </p>

      {/* ADD / EDIT LESSON */}
      <div className="mt-6 mb-6 flex gap-3">
        <input
          value={newLesson}
          onChange={(e) => setNewLesson(e.target.value)}
          placeholder="Lesson title"
          className="flex-1 border p-3 rounded-lg"
        />
        <button
          onClick={addOrEditLesson}
          className="bg-blue-600 text-white px-4 rounded-lg"
        >
          {editingLessonId ? "Update" : "Add"}
        </button>
      </div>

      <h2 className="text-xl font-semibold mb-4">
        Lessons
      </h2>

      <ul className="space-y-3">
        {lessons.map((lesson) => {
          const isDone = completed.includes(lesson.id);

          return (
            <li
              key={lesson.id}
              className={`p-4 border rounded-lg flex justify-between items-center
                ${
                  isDone
                    ? "bg-green-100 border-green-400"
                    : "bg-white"
                }`}
            >
              <span
                onClick={() => toggleLesson(lesson.id)}
                className="cursor-pointer"
              >
                {lesson.title}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(lesson)}
                  className="text-xs bg-yellow-400 px-2 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteLesson(lesson.id)}
                  className="text-xs bg-red-500 text-white px-2 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
