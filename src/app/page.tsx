
"use client";
import Link from "next/link";
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  Layers,
  Settings,
  Search,
  Bell,
  Menu,
  BookOpen,
  Image,
  FolderOpen,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";
import { useEffect } from "react";
import { getQuizzes, deleteQuiz } from "@/lib/storage";
import { Quiz } from "@/types/quiz";



export default function Dashboard() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const stats = [
    {
      title: "Total Quizzes",
      value: quizzes.length,
      icon: BookOpen,
    },
    {
      title: "Slides Generated",
      value: 0,
      icon: Image,
    },
    {
      title: "Saved Projects",
      value: quizzes.length,
      icon: FolderOpen,
    },
    {
      title: "Templates",
      value: 4,
      icon: Layers,
    },
  ];

  useEffect(() => {
    setQuizzes(getQuizzes());
  }, []);

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this quiz?"
    );

    if (!confirmed) return;

    deleteQuiz(id);
    setQuizzes(getQuizzes());
  }
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-slate-800">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-[#101C3D] p-6 text-white transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="mb-10">
          <h1 className="text-2xl font-extrabold">
            TEST POINT <span className="text-yellow-400">PK</span>
          </h1>
          <p className="mt-1 text-xs tracking-widest text-slate-400">
            LEARN • PRACTICE • SUCCEED
          </p>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase text-slate-400">
          Workspace
        </p>

        <nav className="space-y-2">
          <NavItem icon={LayoutDashboard} label="Dashboard" active />
          <NavItem icon={PlusCircle} label="Create New Quiz" />
          <NavItem icon={FileText} label="My Quizzes" />
          <NavItem icon={Layers} label="Slide Templates" />
        </nav>

        <div className="mt-10">
          <p className="mb-3 text-xs font-semibold uppercase text-slate-400">
            Preferences
          </p>
          <NavItem icon={Settings} label="Settings" />
        </div>

        <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/10 p-4">
          <p className="font-semibold">Create better quizzes!</p>
          <p className="mt-1 text-xs text-slate-300">
            Generate professional slides for your educational videos.
          </p>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
        />
      )}

      <main className="min-h-screen lg:ml-64">
        <header className="flex h-20 items-center justify-between border-b bg-white px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              <Menu />
            </button>
            <div>
              <h2 className="text-xl font-bold">Dashboard</h2>
              <p className="hidden text-sm text-slate-500 sm:block">
                Welcome to your quiz creation studio.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center rounded-lg bg-slate-100 px-3 md:flex">
              <Search size={18} className="text-slate-400" />
              <input
                placeholder="Search..."
                className="w-40 bg-transparent p-2 text-sm outline-none"
              />
            </div>
            <button aria-label="Notifications">
              <Bell className="text-slate-500" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400 font-bold text-[#101C3D]">
              TP
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8">
          <section className="mb-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#101C3D] p-6 text-white md:flex-row md:items-center md:p-8">
            <div>
              <p className="mb-2 text-sm font-semibold text-yellow-400">
                QUIZ CREATION STUDIO
              </p>
              <h2 className="text-2xl font-bold md:text-3xl">
                Create Amazing Quiz Slides
              </h2>
              <p className="mt-2 max-w-lg text-sm text-slate-300">
                Turn your questions into professional vertical slides for
                YouTube Shorts, Facebook Reels and TikTok.
              </p>
            </div>
            <Link
              href="/quizzes/new"
              className="flex items-center justify-center gap-2 rounded-lg bg-yellow-400 px-5 py-3 font-bold text-[#101C3D] hover:bg-yellow-300"
            >
              <PlusCircle size={20} />
              Create New Quiz
            </Link>
          </section>

          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.title}
                  className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <Icon className="text-yellow-500" size={22} />
                  </div>
                  <h3 className="text-3xl font-bold">{stat.value}</h3>
                </div>
              );
            })}
          </section>

          <section className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Recent Projects</h3>
                <p className="text-sm text-slate-500">
                  Your recently created quizzes.
                </p>
              </div>
              <button className="flex items-center gap-1 text-sm font-semibold text-blue-700">
                View All <ArrowUpRight size={16} />
              </button>
            </div>

            {quizzes.length === 0 ? (
              <div className="flex flex-col items-center py-12 text-center">
                <div className="mb-4 rounded-full bg-blue-50 p-5">
                  <FileText size={35} className="text-blue-700" />
                </div>

                <h4 className="text-lg font-bold">No quizzes yet</h4>

                <p className="mt-2 text-sm text-slate-500">
                  Create your first quiz to get started.
                </p>

                <Link
                  href="/quizzes/new"
                  className="mt-5 rounded-lg bg-[#101C3D] px-5 py-3 text-sm font-semibold text-white"
                >
                  Create Your First Quiz
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {quizzes.map((quiz) => (
                  <div
                    key={quiz.id}
                    className="flex flex-col justify-between gap-4 rounded-lg border p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h4 className="font-bold text-[#101C3D]">
                        {quiz.title}
                      </h4>

                      <p className="mt-1 text-sm text-slate-500">
                        {quiz.category} • {quiz.questions.length} Questions
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {new Date(quiz.updatedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/quizzes/${quiz.id}/slides`}
                        className="rounded-lg bg-[#101C3D] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900"
                      >
                        Generate Slides
                      </Link>

                      <button
                        onClick={() => handleDelete(quiz.id)}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <footer className="py-8 text-center text-xs text-slate-400">
            © 2026 Test Point PK. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}

function NavItem({
  icon: Icon,
  label,
  active = false,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition ${active
          ? "bg-yellow-400 font-bold text-[#101C3D]"
          : "text-slate-300 hover:bg-white/10 hover:text-white"
        }`}
    >
      <Icon size={19} />
      {label}
    </button>
  );
}
