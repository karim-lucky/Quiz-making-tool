
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Save } from "lucide-react";
import { saveQuiz } from "@/lib/storage";
import { QuizQuestion } from "@/types/quiz";

function createQuestion(): QuizQuestion {
  return {
    id: crypto.randomUUID(),
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    explanation: "",
  };
}

export default function NewQuizPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Pakistan General Knowledge");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<QuizQuestion[]>([
    createQuestion(),
  ]);
  const [error, setError] = useState("");

  function updateQuestion(
    id: string,
    field: keyof QuizQuestion,
    value: string | number
  ) {
    setQuestions((previous) =>
      previous.map((question) =>
        question.id === id
          ? { ...question, [field]: value }
          : question
      )
    );
  }

  function updateOption(
    questionId: string,
    optionIndex: number,
    value: string
  ) {
    setQuestions((previous) =>
      previous.map((question) =>
        question.id === questionId
          ? {
              ...question,
              options: question.options.map((option, index) =>
                index === optionIndex ? value : option
              ),
            }
          : question
      )
    );
  }

  function addQuestion() {
    setQuestions((previous) => [...previous, createQuestion()]);
  }

  function removeQuestion(id: string) {
    if (questions.length === 1) return;

    setQuestions((previous) =>
      previous.filter((question) => question.id !== id)
    );
  }

  function handleSave() {
    if (!title.trim()) {
      setError("Please enter a quiz title.");
      return;
    }

    if (
      questions.some(
        (q) =>
          !q.question.trim() ||
          q.options.some((option) => !option.trim()) ||
          !q.explanation.trim()
      )
    ) {
      setError(
        "Please complete every question, all four options and its explanation."
      );
      return;
    }

    const now = new Date().toISOString();

    saveQuiz({
      id: crypto.randomUUID(),
      title: title.trim(),
      category,
      description: description.trim(),
      questions,
      createdAt: now,
      updatedAt: now,
    });

    router.push("/");
  }

  return (
    <main className="min-h-screen bg-[#F5F7FB] p-5 md:p-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <p className="text-sm font-bold text-yellow-600">
            TEST POINT PK STUDIO
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#101C3D]">
            Create New Quiz
          </h1>
          <p className="mt-2 text-slate-500">
            Add your quiz information and questions.
          </p>
        </div>

        <section className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-bold">Quiz Information</h2>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Quiz Title *
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Example: Pakistan General Knowledge Quiz"
                className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border bg-white p-3 outline-none focus:border-blue-600"
              >
                <option>Pakistan General Knowledge</option>
                <option>English</option>
                <option>Science</option>
                <option>Mathematics</option>
                <option>Current Affairs</option>
                <option>Islamic Studies</option>
                <option>Computer Science</option>
                <option>IQ and Reasoning</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write a short quiz description..."
                rows={3}
                className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </section>

        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#101C3D]">
              Quiz Questions
            </h2>
            <p className="text-sm text-slate-500">
              {questions.length} question(s) added
            </p>
          </div>

          <button
            onClick={addQuestion}
            className="flex items-center gap-2 rounded-lg bg-[#101C3D] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-900"
          >
            <Plus size={18} />
            Add Question
          </button>
        </div>

        <div className="space-y-6">
          {questions.map((question, index) => (
            <section
              key={question.id}
              className="rounded-xl border bg-white p-5 shadow-sm md:p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-bold text-[#101C3D]">
                  Question {index + 1}
                </h3>

                <button
                  onClick={() => removeQuestion(question.id)}
                  disabled={questions.length === 1}
                  className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label={`Remove question ${index + 1}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <label className="mb-2 block text-sm font-semibold">
                Question *
              </label>

              <textarea
                value={question.question}
                onChange={(e) =>
                  updateQuestion(question.id, "question", e.target.value)
                }
                placeholder="Enter your question here..."
                rows={2}
                className="mb-5 w-full rounded-lg border p-3 outline-none focus:border-blue-600"
              />

              <label className="mb-3 block text-sm font-semibold">
                Answer Options *
              </label>

              <div className="grid gap-3 md:grid-cols-2">
                {question.options.map((option, optionIndex) => (
                  <div key={optionIndex}>
                    <label className="mb-1 block text-xs font-semibold text-slate-500">
                      Option {String.fromCharCode(65 + optionIndex)}
                    </label>

                    <input
                      value={option}
                      onChange={(e) =>
                        updateOption(
                          question.id,
                          optionIndex,
                          e.target.value
                        )
                      }
                      placeholder={`Enter option ${String.fromCharCode(65 + optionIndex)}`}
                      className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold">
                  Correct Answer *
                </label>

                <select
                  value={question.correctAnswer}
                  onChange={(e) =>
                    updateQuestion(
                      question.id,
                      "correctAnswer",
                      Number(e.target.value)
                    )
                  }
                  className="w-full rounded-lg border bg-white p-3 outline-none focus:border-blue-600"
                >
                  {question.options.map((_, optionIndex) => (
                    <option key={optionIndex} value={optionIndex}>
                      Option {String.fromCharCode(65 + optionIndex)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold">
                  Explanation *
                </label>

                <textarea
                  value={question.explanation}
                  onChange={(e) =>
                    updateQuestion(
                      question.id,
                      "explanation",
                      e.target.value
                    )
                  }
                  placeholder="Explain why this answer is correct..."
                  rows={3}
                  className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                />
              </div>
            </section>
          ))}
        </div>

        {error && (
          <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mt-7 flex flex-col justify-end gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-lg border bg-white px-6 py-3 text-center font-semibold text-slate-700"
          >
            Cancel
          </Link>

          <button
            onClick={handleSave}
            className="flex items-center justify-center gap-2 rounded-lg bg-yellow-400 px-6 py-3 font-bold text-[#101C3D] hover:bg-yellow-300"
          >
            <Save size={18} />
            Save Quiz
          </button>
        </div>
      </div>
    </main>
  );
}
