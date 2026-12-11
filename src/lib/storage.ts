
import { Quiz } from "@/types/quiz";

const STORAGE_KEY = "test-point-pk-quizzes";

export function getQuizzes(): Quiz[] {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveQuiz(quiz: Quiz): void {
  const quizzes = getQuizzes();

  const existingIndex = quizzes.findIndex(
    (item) => item.id === quiz.id
  );

  if (existingIndex >= 0) {
    quizzes[existingIndex] = quiz;
  } else {
    quizzes.unshift(quiz);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(quizzes));
}

export function deleteQuiz(id: string): void {
  const quizzes = getQuizzes().filter((quiz) => quiz.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quizzes));
}
