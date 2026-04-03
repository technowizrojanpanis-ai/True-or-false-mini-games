import { useEffect, useState } from "react";

export function useStudentProgress(studentId) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data fetch - replace with API call in production
    fetch("/students.json")
      .then(r => r.json())
      .then(data => {
        const s = data.students.find(it => it.id === studentId) ?? null;
        setStudent(s);
      })
      .catch(err => console.error("Failed to load student data:", err))
      .finally(() => setLoading(false));
  }, [studentId]);

  const updateGame = (gameKey, updates) => {
    if (!student) return;
    setStudent(prev => ({
      ...prev,
      games: {
        ...prev.games,
        [gameKey]: { ...prev.games?.[gameKey], ...updates }
      }
    }));
    // In production: PATCH /api/students/${studentId}/games/${gameKey} with updates
  };

  return { student, loading, updateGame };
}