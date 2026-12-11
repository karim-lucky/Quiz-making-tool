
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import { toPng } from "html-to-image";
import JSZip from "jszip";

import {
  ArrowLeft,
  Download,
  Image as ImageIcon,
  Loader2,
  Monitor,
  Smartphone,
} from "lucide-react";

import { getQuizzes } from "@/lib/storage";
import { Quiz } from "@/types/quiz";

import QuizSlide, {
  SlideData,
  SlideOrientation,
} from "@/components/slides/quiz-slide";

export default function SlidesPage() {
  const params = useParams<{ id: string }>();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);

  const [orientation, setOrientation] =
    useState<SlideOrientation>("landscape");

  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedQuiz = getQuizzes().find(
      (item) => item.id === params.id
    );

    setQuiz(savedQuiz || null);
    setLoading(false);
  }, [params.id]);

  const slides: SlideData[] = quiz
    ? [
        { type: "intro", quiz },

        ...quiz.questions.flatMap((_, index) => [
          {
            type: "question" as const,
            quiz,
            questionIndex: index,
          },
          {
            type: "answer" as const,
            quiz,
            questionIndex: index,
          },
        ]),

        { type: "outro", quiz },
      ]
    : [];

  const isLandscape = orientation === "landscape";

  const slideWidth = isLandscape ? 640 : 360;
  const slideHeight = isLandscape ? 360 : 640;

  async function exportSlide(index: number) {
    const elements =
      document.querySelectorAll<HTMLElement>("[data-slide]");

    const element = elements[index];

    if (!element) return;

    setExporting(true);
    setMessage("");

    try {
      const dataUrl = await toPng(element, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: "#101C3D",
        width: slideWidth,
        height: slideHeight,
      });

      const link = document.createElement("a");

      link.download = `test-point-slide-${String(index + 1).padStart(2, "0")}.png`;
      link.href = dataUrl;
      link.click();

      setMessage(`Slide ${index + 1} downloaded successfully.`);
    } catch (error) {
      console.error(error);
      setMessage("Could not export slide. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  async function exportAllSlides() {
    const elements =
      document.querySelectorAll<HTMLElement>("[data-slide]");

    if (elements.length === 0) return;

    setExporting(true);
    setMessage("");

    try {
      const zip = new JSZip();

      for (let index = 0; index < elements.length; index++) {
        const dataUrl = await toPng(elements[index], {
          pixelRatio: 3,
          cacheBust: true,
          backgroundColor: "#101C3D",
          width: slideWidth,
          height: slideHeight,
        });

        const base64 = dataUrl.split(",")[1];

        zip.file(
          `slide-${String(index + 1).padStart(2, "0")}.png`,
          base64,
          { base64: true }
        );
      }

      const blob = await zip.generateAsync({ type: "blob" });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `test-point-pk-${orientation}-slides.zip`;

      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      setMessage("All slides downloaded successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Could not create ZIP. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading slides...
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">Quiz not found</h2>

        <Link href="/" className="mt-4 inline-block text-blue-700">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F7FB] p-5 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-2 text-sm text-slate-600"
            >
              <ArrowLeft size={17} />
              Dashboard
            </Link>

            <h1 className="text-2xl font-bold text-[#101C3D]">
              Quiz Slide Studio
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              {quiz.title} • {slides.length} slides
            </p>
          </div>

          <button
            onClick={exportAllSlides}
            disabled={exporting}
            className="flex items-center justify-center gap-2 rounded-lg bg-yellow-400 px-5 py-3 font-bold text-[#101C3D] hover:bg-yellow-300 disabled:opacity-60"
          >
            {exporting ? (
              <Loader2 className="animate-spin" size={19} />
            ) : (
              <Download size={19} />
            )}

            {exporting ? "Preparing ZIP..." : "Download All ZIP"}
          </button>
        </div>

        {/* Format Selector */}
        <div className="mb-6 rounded-xl border bg-white p-5">
          <h2 className="mb-2 text-lg font-bold text-[#101C3D]">
            Choose Video Format
          </h2>

          <p className="mb-5 text-sm text-slate-500">
            Select the format for your video.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">

            {/* Landscape */}
            <button
              onClick={() => {
                setOrientation("landscape");
                setMessage("");
              }}
              className={`rounded-xl border-2 p-4 text-left transition ${
                isLandscape
                  ? "border-yellow-400 bg-yellow-50"
                  : "border-slate-200 hover:border-slate-400"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <Monitor size={25} className="text-[#101C3D]" />

                {isLandscape && (
                  <span className="text-xs font-bold text-green-700">
                    SELECTED ✓
                  </span>
                )}
              </div>

              <div className="mb-3 flex aspect-video w-full items-center justify-center rounded-lg bg-[#101C3D]">
                <span className="text-xs font-bold tracking-widest text-yellow-400">
                  TEST POINT PK
                </span>
              </div>

              <h3 className="font-bold text-[#101C3D]">
                Landscape (16:9)
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Regular YouTube videos
              </p>

              <p className="mt-2 text-xs font-bold text-blue-700">
                1920 × 1080 px
              </p>
            </button>

            {/* Vertical */}
            <button
              onClick={() => {
                setOrientation("portrait");
                setMessage("");
              }}
              className={`rounded-xl border-2 p-4 text-left transition ${
                !isLandscape
                  ? "border-yellow-400 bg-yellow-50"
                  : "border-slate-200 hover:border-slate-400"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <Smartphone size={25} className="text-[#101C3D]" />

                {!isLandscape && (
                  <span className="text-xs font-bold text-green-700">
                    SELECTED ✓
                  </span>
                )}
              </div>

              <div className="mb-3 flex h-[120px] justify-center">
                <div className="flex aspect-[9/16] h-full items-center justify-center rounded-lg bg-[#101C3D]">
                  <span className="text-[8px] font-bold tracking-widest text-yellow-400">
                    TEST POINT PK
                  </span>
                </div>
              </div>

              <h3 className="font-bold text-[#101C3D]">
                Vertical (9:16)
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Shorts, Reels and TikTok
              </p>

              <p className="mt-2 text-xs font-bold text-blue-700">
                1080 × 1920 px
              </p>
            </button>

          </div>

          <div className="mt-5 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
            Selected format:{" "}
            <strong className="text-[#101C3D]">
              {isLandscape
                ? "Landscape – 1920 × 1080"
                : "Vertical – 1080 × 1920"}
            </strong>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
            {message}
          </div>
        )}

        {/* Slide Information */}
        <div className="mb-6 rounded-xl border bg-white p-4">
          <div className="flex items-center gap-3">
            <ImageIcon className="text-yellow-500" />

            <div>
              <h2 className="font-bold">Generated Slides</h2>

              <p className="text-xs text-slate-500">
                {isLandscape
                  ? "Landscape format • 1920 × 1080 px"
                  : "Vertical format • 1080 × 1920 px"}
                {" • "}
                {slides.length} slides
              </p>
            </div>
          </div>
        </div>

        {/* Slides Preview */}
        <div
          className={`grid justify-items-center gap-8 ${
            isLandscape
              ? "grid-cols-1 xl:grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
          }`}
        >
          {slides.map((slide, index) => (
            <div
              key={`${orientation}-${index}`}
              className="w-full"
              style={{ maxWidth: slideWidth }}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#101C3D]">
                  Slide {index + 1}

                  <span className="ml-2 font-normal text-slate-500">
                    {slide.type === "question"
                      ? `Question ${slide.questionIndex + 1}`
                      : slide.type === "answer"
                      ? `Answer ${slide.questionIndex + 1}`
                      : slide.type === "intro"
                      ? "Introduction"
                      : "Outro"}
                  </span>
                </h3>

                <button
                  onClick={() => exportSlide(index)}
                  disabled={exporting}
                  className="flex items-center gap-1 rounded-lg border bg-white px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-50 disabled:opacity-50"
                >
                  <Download size={14} />
                  PNG
                </button>
              </div>

              <div className="w-full overflow-hidden rounded-xl shadow-lg">
                <QuizSlide
                  slide={slide}
                  orientation={orientation}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-10 text-center">
          <Link
            href="/"
            className="inline-block rounded-lg border bg-white px-5 py-3 text-sm font-semibold text-slate-700"
          >
            Back to Dashboard
          </Link>
        </div>

      </div>
    </main>
  );
}
